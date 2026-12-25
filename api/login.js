const useremail = "demo123@gmail.com";
const password = 123456789;

module.exports = function handler(req, res) {
    if (req.method === "OPTIONS") {
        return res.status(200).end();
    }

    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});

    if (body.useremail === useremail && Number(body.password) === password) {
        return res.status(200).json(true);
    }

    return res.status(200).json(false);
};
