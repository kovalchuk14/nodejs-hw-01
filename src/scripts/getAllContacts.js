import { readContacts } from "../utils/readContacts.js";

export const getAllContacts = async () => {
    let data = await readContacts();
    return data;
};

console.log(await getAllContacts());
