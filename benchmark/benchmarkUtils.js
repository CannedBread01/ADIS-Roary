import http from 'k6/http';
import {check} from 'k6';

export const BASE = 'https://adis-vm-786281df-ae38-408d-8a3e-35700ea4ba9e.lxd-vs.uni-ulm.de';

// AI generated posts for simulation of user activity
const socialMediaPosts = [
    "Coffee first, adulting later.",
    "Just finished a 5k in the rain and honestly I feel unstoppable right now.",
    "Hot take: leftover pizza is better cold than reheated.",
    "Spent the whole afternoon reorganizing my bookshelf by color and it looks amazing, though I can no longer find a single book.",
    "Sunset over the lake tonight was unreal.",
    "Does anyone else have five tabs open just to remember one word?",
    "Tried making sourdough from scratch this weekend. The crust is a little dark, the crumb is dense, and I am still going to eat the whole loaf with butter.",
    "Monday energy: low.",
    "Found a tiny neighborhood bakery around the corner with the best cardamom buns I have ever had.",
    "Reminder to drink some water and step away from your screen for five minutes.",
    "Why does a 20-minute errand always turn into an hour and a half?",
    "Took the scenic route home today and spotted two deer near the edge of the woods. Small moments like that really reset the week.",
    "Currently obsessed with this playlist.",
    "Nothing beats the smell of fresh rain on hot pavement.",
    "I told myself I would go to bed early tonight. It is now 12:45 AM and I am watching a documentary about deep-sea hydrothermal vents.",
    "New personal best at the climbing gym today!",
    "Unpopular opinion: rainy days are the best days to get chores done because you don't feel like you're missing out on anything outside.",
    "brb, making tea.",
    "Finally cleaned out my camera roll and deleted three thousand blurry photos of my cat sleeping.",
    "Sometimes the best plan is having no plan at all—just a good book, a quiet afternoon, and zero alarms set for tomorrow morning."
];

//export const options = {noCookiesReset: true, /* retain the session */};

export function requestRoars() {
    return http.get(`${BASE}/api/posts`);
}

export function postRandomRoar() {
    const randomPost = socialMediaPosts[Math.floor(Math.random() * socialMediaPosts.length)];
    return http.post(`${BASE}/api/posts`, JSON.stringify({content: randomPost}), {
        headers: {'Content-Type': 'application/json'}
    });
}

export function createNewUser(username) {
    const res = http.post(`${BASE}/registerUser`, {
        name: username,
        pwd_original: '123456789123',
        pwd_confirm: '123456789123'
    });
    return res;
}

export function loginUser(username) {
    const res = http.post(`${BASE}/loginUser`, {name: username, pwd_original: '123456789123'});
    return res;
}

export function deleteUser(username) {
    const res = http.post(`${BASE}/deleteUser`);
    return res;
}

export function deleteAllUserRoars() {
    const res = http.post(`${BASE}/deleteRoars`);
    return res;
}

// export default function () {
//     if (__ITER === 0) // only in this VU’s first iteration
//         http.post(`${BASE}/loginUser`, {name: 'BenchmarkBot1', pwd_original: '123456789123'});
//     http.get(`${BASE}/`);
//
//     const res = http.get(`${BASE}/`);
//     check(res, {'session works': r => !r.url.includes('/login')});
// }