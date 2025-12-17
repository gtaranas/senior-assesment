class Logger {
    info(message) {
        console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
    }

    warn(message) {
        console.warn(`[WARN] ${new Date().toISOString()} - ${message}`);
    }

    error(message, error) {
        console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error ? error.message : '');
    }
}

module.exports = Logger;
