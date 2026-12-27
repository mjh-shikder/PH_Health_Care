import config from "../config";

export const getBkashIdToken = async () => { 

    const response = await fetch(`${config.bak_url}/tokenized/checkout/token/grant`, {
        method: "POST",
        headers: {
            "content-type": "application/json",
            Accept: "application/json",
            username: config.bkash_username,
            password: config.bkash_password,
        },
        body: JSON.stringify({
            app_key: config.bkash_app_key,
            app_secret: config.bkash_app_secret,
        }),
    });

    const result = await response.json();

    return result;
}