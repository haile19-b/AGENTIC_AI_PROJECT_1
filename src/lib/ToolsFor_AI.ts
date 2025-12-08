import { Type } from '@google/genai';

// The actual function you want to run
export const databaseSave = (item: string, price: number): string => {
    console.log(`\n💾 TOOL RUNNING: Saving structured data: Item='${item}', Price=${price} to DB...`);
    // This is where you would connect to your database in a real app
    return "Success: Item saved.";
};

// The schema the AI reads
export const databaseSaveSchema = {
    name: 'databaseSave',
    description: 'Saves a sales transaction item and price to the company database. Use this when the user mentions selling or saving a specific item.',
    parameters: {
        type: Type.OBJECT,
        properties: {
            item: { type: Type.STRING, description: 'A description of the item sold (e.g., "car", "laptop").' },
            price: { type: Type.NUMBER, description: 'The price of the item sold, in USD.' },
        },
        required: ['item', 'price'],
    },
};
