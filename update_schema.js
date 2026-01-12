import PocketBase from "pocketbase";

const pb = new PocketBase("http://127.0.0.1:8090");

async function main() {
  try {
    console.log("🔄 Đang kết nối PocketBase...");
    await pb.admins.authWithPassword("phu@digital.com", "1234567890");

    const collection = await pb.collections.getOne("mango_landing");

    let updated = false;

    // Update fields
    collection.fields = collection.fields.map((f) => {
      if (f.name === "hero_image" && f.required === false) {
        f.required = true;
        updated = true;
        console.log("✅ Đã chuyển hero_image sang Required");
      }
      return f;
    });

    if (updated) {
      await pb.collections.update(collection.id, collection);
      console.log("🎉 Đã cập nhật Schema thành công!");
    } else {
      console.log("👍 Các fields đã đúng yêu cầu.");
    }
  } catch (err) {
    console.error("❌ Lỗi:", err.message);
  }
}

main();
