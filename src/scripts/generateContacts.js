import { writeContacts } from "../utils/writeContacts.js";
import { createFakeContact } from "../utils/createFakeContact.js";
import { readContacts } from "../utils/readContacts.js";

const generateContacts = async (number) => {
    let data = await readContacts();

    for (let i = 0; i < number; i++) {
        data.push(createFakeContact());
    };
    await writeContacts(data);
};

generateContacts(5);
