const crypto = require('crypto');
const fs = require('fs');

/**
 * Creates an ONDC / Beckn compliant Ed25519 Authorization header signature.
 * 
 * @param {Object|String} payload - Request payload object or string
 * @param {String} subscriberId - Subscriber ID registered on ONDC (e.g. tastenova-bap.in)
 * @param {String} keyId - Key ID / Unique Key Unique Identifier (e.g. key_v1)
 * @param {String} privateKeyPemOrBase64 - Ed25519 Private Key in PEM or Raw Base64 string
 * @returns {String} Authorization header string
 */
function createOndcAuthHeader(payload, subscriberId, keyId, privateKeyPemOrBase64) {
  const created = Math.floor(Date.now() / 1000);
  const expires = created + 300; // 5 minute validity window per Beckn specs

  const payloadString = typeof payload === 'string' ? payload : JSON.stringify(payload);
  const digest = crypto.createHash('blake2b512').update(payloadString).digest('base64');

  const signingString = `(created): ${created}\n(expires): ${expires}\ndigest: BLAKE-512=${digest}`;

  let privateKey;
  if (privateKeyPemOrBase64.includes('BEGIN PRIVATE KEY')) {
    privateKey = crypto.createPrivateKey(privateKeyPemOrBase64);
  } else {
    // Treat as raw ed25519 seed or base64 key
    privateKey = crypto.createPrivateKey({
      key: Buffer.from(privateKeyPemOrBase64, 'base64'),
      format: 'der',
      type: 'pkcs8'
    });
  }

  const signature = crypto.sign(null, Buffer.from(signingString), privateKey).toString('base64');

  return `Signature keyId="${subscriberId}|${keyId}|ed25519",algorithm="ed25519",created="${created}",expires="${expires}",headers="(created) (expires) digest",signature="${signature}"`;
}

/**
 * Verifies an incoming ONDC / Beckn authorization header.
 * 
 * @param {String} authHeader - Value of Authorization header
 * @param {Object|String} payload - Incoming request body
 * @param {String} publicKeyBase64OrPem - Sender's public key registered on ONDC
 * @returns {Boolean} True if signature is valid and timestamp window is active
 */
function verifyOndcAuthHeader(authHeader, payload, publicKeyBase64OrPem) {
  if (!authHeader) return false;

  try {
    const keyIdMatch = authHeader.match(/keyId="([^"]+)"/);
    const createdMatch = authHeader.match(/created="([^"]+)"/);
    const expiresMatch = authHeader.match(/expires="([^"]+)"/);
    const signatureMatch = authHeader.match(/signature="([^"]+)"/);

    if (!createdMatch || !expiresMatch || !signatureMatch) return false;

    const created = parseInt(createdMatch[1], 10);
    const expires = parseInt(expiresMatch[1], 10);
    const signature = signatureMatch[1];

    const now = Math.floor(Date.now() / 1000);
    if (now > expires || now < created - 60) {
      console.warn('[ONDC Security] Request signature timestamp outside valid 5-min window.');
      return false;
    }

    const payloadString = typeof payload === 'string' ? payload : JSON.stringify(payload);
    const digest = crypto.createHash('blake2b512').update(payloadString).digest('base64');
    const signingString = `(created): ${created}\n(expires): ${expires}\ndigest: BLAKE-512=${digest}`;

    let publicKey;
    if (publicKeyBase64OrPem.includes('BEGIN PUBLIC KEY')) {
      publicKey = crypto.createPublicKey(publicKeyBase64OrPem);
    } else {
      publicKey = crypto.createPublicKey({
        key: Buffer.from(publicKeyBase64OrPem, 'base64'),
        format: 'der',
        type: 'spki'
      });
    }

    return crypto.verify(null, Buffer.from(signingString), publicKey, Buffer.from(signature, 'base64'));
  } catch (err) {
    console.error('[ONDC Security] Signature verification error:', err.message);
    return false;
  }
}

module.exports = {
  createOndcAuthHeader,
  verifyOndcAuthHeader
};
