const jwt = require('jsonwebtoken');
const { accessTokenSecret } = require('../config/jwt');

const verifyAttachUserToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        //return res.status(401).json({ message: '🚫 Unauthorized: No token provided' });
        next();
    }else{
        const token = authHeader.split(' ')[1];

        try {
            const decoded = jwt.verify(token, accessTokenSecret);
            req.user = decoded; // Attach user data to the request
            next(); // Proceed to the controller
        } catch (err) {
            //return res.status(403).json({ message: '🚫 Forbidden: Invalid or expired token' });
            next();
        }
    }
};

module.exports = verifyAttachUserToken;
