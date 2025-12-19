class TimeoutError extends Error {
    constructor(message, meta = {}) {
        super(message);
        this.name = "Timeout Error";
        this.meta = meta;
    }
}

function withTimeout(promise, ms, meta = {}) {
    let timer;

    const timeoutPromise = new Promise((_, reject) => {
        timer = setTimeout(() => {
            reject(new TimeoutError(`Timeout after ${ms}`, meta))
        }, ms);

        )
    }

    ))
}