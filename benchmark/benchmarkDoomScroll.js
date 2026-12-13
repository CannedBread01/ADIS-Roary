import http from 'k6/http';
import {check} from 'k6';
import {requestRoars, postRandomRoar, BASE, loginUser, deleteUser} from './benchmarkUtils.js';

const USER_COUNT = 300;
const ACTION_COUNT_PER_USER = 10;
const DOOM_SCROLL_RATIO = 0.95;

export const options = {
    vus: USER_COUNT,
    noCookiesReset: true, /* retain the session */
    setupTimeout: '4m',
    teardownTimeout: '4m',
};

// create users for the benchmark before the test starts
export function setup() {
    console.log(`[Creating ${USER_COUNT} users for the benchmark]`);
    const users = [];

    for (let i = 1; i <= USER_COUNT; i++) {
        const username = `BenchmarkBot${i}`;
        users.push(username);
        const res = http.post(`${BASE}/registerUser`, {
            name: username,
            pwd_original: '123456789123',
            pwd_confirm: '123456789123'
        });
    }
    console.log(`[Created ${users.length} users for the benchmark]`);
    return users;
}

// benchmark scenario
export default function (data) {
    const user = data[__VU - 1];
    loginUser(user);

    for (let i = 1; i <= ACTION_COUNT_PER_USER; i++) {
        if (Math.random() < DOOM_SCROLL_RATIO) {
            const res = requestRoars()
            check(res, {'POST request returns 200 OK': (r) => r.status === 200});
        } else {
            const res = postRandomRoar()
            check(res, {'POST request returns 200 OK': (r) => r.status === 200});
        }
    }

}

// clean up after benchmark
export function teardown(data) {
    console.log("[Cleaning up users after the benchmark]");
    for (const username of data) {
        loginUser(username);
        deleteUser(username);
    }
}