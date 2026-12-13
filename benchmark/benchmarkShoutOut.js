import http from 'k6/http';
import {check} from 'k6';
import {requestRoars, postRandomRoar, BASE, loginUser, deleteUser, createNewUser} from './benchmarkUtils.js';

const USER_COUNT = 150;
const ACTION_COUNT_PER_USER = 10;

export const options = {
    vus: USER_COUNT,
    teardownTimeout: '10m',
};

// benchmark scenario
export default function () {
    for (let i = 1; i <= ACTION_COUNT_PER_USER; i++) {
        const username = `BenchmarkBot${__VU}${i}`;
        const res = createNewUser(username)
        check(res, {'POST request returns 200 OK': (r) => r.status === 200});
    }

}

// clean up after benchmark
export function teardown(data) {
    console.log("[Cleaning up users after the benchmark]");
    for (let i = 1; i <= USER_COUNT; i++) {
        for (let j = 1; j <= ACTION_COUNT_PER_USER; j++) {
            const username = `BenchmarkBot${i}${j}`;
            loginUser(username);
            deleteUser(username);
        }
    }
}