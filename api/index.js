module.exports = async function handler(req, res) {
  try {
    const { reqHandler } = await import('../dist/ecommerce/server/server.mjs');

    if (typeof reqHandler !== 'function') {
      throw new Error('Angular server module does not export a request handler');
    }

    return reqHandler(req, res);
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).send('Internal Server Error: ' + error.message);
  }
};
