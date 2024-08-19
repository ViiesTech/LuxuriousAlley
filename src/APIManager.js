import axios from "axios";

const api = axios.create({
    baseURL: "http:192.168.18.190:3443",
    timeout: 5000
});

const errHandler = (err) => {
    console.log(err);
    return err;
}

export const loadAppContent = async () => {
    try {
        const res = await api.get('/customer/app/get_app_content');
        return res.data;
    }catch (err) {
        errHandler(err);
    }
}