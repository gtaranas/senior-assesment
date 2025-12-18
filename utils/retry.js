const retry = async function(methodToRetryFn, retryNumber = 3, backoffTimeMilliseconds = 200) {
    let retryAttempts = 0;
    let retryStart = new Date();
    let success = false;
    let data = undefined;

    while (!success && retryAttempts < retryNumber) {
        try {
            data = await methodToRetryFn.apply();
        }
        catch (err) {
            retryAttempts++;
        }
    }

    return {
        success,
        data
    };
}

module.exports = retry;