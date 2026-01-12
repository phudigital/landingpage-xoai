import PocketBase from "pocketbase";
import fs from "fs";

const pb = new PocketBase("http://127.0.0.1:8090");

async function main() {
  try {
    console.log("🔄 Connecting to PocketBase...");

    // 1. Authenticate
    try {
      await pb.admins.authWithPassword("admin@example.com", "1234567890");
      console.log("✅ Logged in as Admin");
    } catch (e) {
      console.error("❌ Failed to login. Reason:", e.message);
      process.exit(1);
    }

    const collectionName = "mango_landing";

    // 2. Delete existing collection to RESET
    try {
      const existing = await pb.collections.getOne(collectionName);
      console.log(`ℹ️ Collection ${collectionName} exists. Deleting...`);
      await pb.collections.delete(existing.id);
      console.log(`✅ Deleted old collection.`);
    } catch {
      // Not found
    }

    // 3. Create collection with EXPLICIT schema
    console.log(`Creating collection ${collectionName}...`);

    const data = {
      name: collectionName,
      type: "base",
      fields: [
        {
          name: "hero_title",
          type: "text",
          required: true,
          presentable: true,
          options: { min: null, max: 200, pattern: "" },
        },
        {
          name: "hero_description",
          type: "text",
          required: true,
          options: { min: null, max: 500, pattern: "" },
        },
        {
          name: "price_per_kg",
          type: "number",
          required: true,
          options: { min: 0, max: null, noDecimal: false },
        },
        {
          name: "product_details",
          type: "editor",
          required: false,
          options: { convertUrls: false },
        },
        {
          name: "cta_link",
          type: "url",
          required: true,
          options: { exceptDomains: null, onlyDomains: null },
        },
        {
          name: "is_active",
          type: "bool",
          required: false,
          options: {},
        },
        {
          name: "hero_image",
          type: "file",
          required: true,
          options: {
            maxSelect: 1,
            maxSize: 5242880,
            mimeTypes: [
              "image/jpeg",
              "image/png",
              "image/svg+xml",
              "image/gif",
              "image/webp",
            ],
            thumbs: [],
            protected: false,
          },
        },
      ],
      listRule: "", // Public
      viewRule: "", // Public
      createRule: "@request.auth.id != ''",
      updateRule: "@request.auth.id != ''",
      deleteRule: "@request.auth.id != ''",
    };

    try {
      await pb.collections.create(data);
      console.log(`✅ Created collection: ${collectionName}`);
    } catch (err) {
      console.error(`❌ Error creating collection:`, err.data || err.message);
      process.exit(1);
    }

    // 4. Create sample data with IMAGE
    try {
      console.log("Reading mango.png...");
      let imageBlob;
      try {
        const imageBuffer = fs.readFileSync("mango.png");
        imageBlob = new Blob([imageBuffer], { type: "image/png" });
      } catch (fileErr) {
        console.warn(
          "⚠️ mango.png not found, creating without image will fail (required=true)."
        );
        throw fileErr;
      }

      const formData = new FormData();
      formData.append("hero_title", "Xoài Cao Lãnh - Nữ Hoàng Xoài Nhiệt Đới");
      formData.append(
        "hero_description",
        "Hương vị ngọt ngào, thơm dịu, vỏ vàng óng ả. Xoài Cát Chu Cao Lãnh được trồng theo tiêu chuẩn VietGAP, đảm bảo an toàn và chất lượng tuyệt hảo cho gia đình bạn."
      );
      formData.append("price_per_kg", "65000");
      formData.append(
        "product_details",
        "<h3>Thông tin sản phẩm</h3><ul><li><strong>Xuất xứ:</strong> Cao Lãnh, Đồng Tháp</li><li><strong>Loại:</strong> Xoài Cát Chu</li><li><strong>Trọng lượng:</strong> 350g - 450g/trái</li><li><strong>Độ ngọt:</strong> Ngọt đậm, ít xơ</li></ul><p>Phù hợp làm quà biếu hoặc tráng miệng.</p>"
      );
      formData.append("cta_link", "https://zalo.me/0912345678");
      formData.append("is_active", "true");
      formData.append("hero_image", imageBlob, "mango.png");

      await pb.collection(collectionName).create(formData);
      console.log("✅ Created sample record WITH IMAGE");
    } catch (e) {
      console.error("❌ Error creating sample data:", e.message);
      if (e.data)
        console.error("Error Details:", JSON.stringify(e.data, null, 2));
    }
  } catch (err) {
    console.error("❌ System Error:", err);
  }
}

main();
