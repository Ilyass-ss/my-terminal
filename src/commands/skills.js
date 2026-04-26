export default function skills() {
    const mySkills = {
        Python: '70%',
        JS: '85%',
        HTML: '98%',
        CSS: '92%',
        React: '90%',
        Tailwind: '95%',
    }
    return Object.entries(mySkills).map(([key, value]) => `-${key}: ${value}\n`);
}