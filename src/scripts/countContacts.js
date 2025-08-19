import { readContacts } from "../utils/readContacts.js";

export const countContacts = async () => {
    let data = await readContacts();
    return data.length;
};

console.log(await countContacts());
