const prisma = require("../config/dbConfig");
const { v4: uuidv4 } = require("uuid");

/**
 * GET /api/certificates/verify/:credentialUrl
 * Public: verify a certificate
 */
exports.verifyCertificate = async (req, res) => {
  try {
    const cert = await prisma.certificate.findUnique({
      where: { credentialUrl: req.params.credentialUrl },
      include: { user: { select: { name: true, username: true, avatar: true } } },
    });
    if (!cert) return res.status(404).json({ valid: false, error: "Certificate not found" });
    res.json({ valid: true, certificate: cert });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET /api/certificates/me
 * Get certificates of logged-in user
 */
exports.getMyCertificates = async (req, res) => {
  try {
    const certificates = await prisma.certificate.findMany({
      where: { userId: req.user.id },
      orderBy: { issuedAt: "desc" },
    });
    res.json({ certificates });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * POST /api/certificates/issue
 * Admin: issue a certificate to a user
 */
exports.issueCertificate = async (req, res) => {
  try {
    const { userId, title, metadata } = req.body;
    const credentialUrl = `ALGO-${uuidv4().split("-")[0].toUpperCase()}`;

    const cert = await prisma.certificate.create({
      data: { userId, title, credentialUrl, metadata: metadata || {} },
    });

    // Notify user
    await prisma.notification.create({
      data: {
        userId,
        title: "🎉 Certificate Issued!",
        message: `Your "${title}" certificate has been issued. Credential ID: ${credentialUrl}`,
        type: "certificate",
      },
    });

    res.status(201).json({ certificate: cert });
  } catch (err) {
    console.error("issueCertificate error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
