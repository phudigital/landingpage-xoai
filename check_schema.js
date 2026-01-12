import PocketBase from "pocketbase";

const pb = new PocketBase("http://127.0.0.1:8090");

async function main() {
  try {
    await pb.admins.authWithPassword("phu@digital.com", "1234567890");
    const collection = await pb.collections.getOne("mango_landing");
    console.log(JSON.stringify(collection, null, 2));
  } catch (err) {
    console.error(err);
  }
}

main();
