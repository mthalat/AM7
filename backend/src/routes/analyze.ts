import { Router } from "express";
import { GoogleGenAI } from "@google/genai";

export const analyzeRouter = Router();

function getAI() {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_API_KEY is not set. Please add it in your environment variables.");
  }
  return new GoogleGenAI({ apiKey });
}

analyzeRouter.post("/analyze", async (req, res) => {
  try {
    const { image } = req.body as { image?: string };

    if (!image || typeof image !== "string") {
      res.status(400).json({ error: "يجب تقديم صورة صالحة" });
      return;
    }

    const matches = image.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
    if (!matches) {
      res.status(400).json({ error: "تنسيق الصورة غير صالح" });
      return;
    }

    const mimeType = `image/${matches[1]}` as "image/jpeg" | "image/png" | "image/webp";
    const base64Data = matches[2];

    const ai = getAI();

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { inlineData: { mimeType, data: base64Data } },
            {
              text: `أنت مساعد ذكي متخصص في تحليل صور الطعام والمكونات الغذائية.

مهمتك: تحليل هذه الصورة وإيجاد جميع المكونات الغذائية والأطعمة الموجودة فيها.

التعليمات:
- ابحث عن كل الأطعمة والمكونات المرئية في الصورة
- أعطِ اسم كل مكون باللغة العربية
- إذا كانت الصورة لثلاجة أو مطبخ، اذكر كل ما تراه من أطعمة ومكونات
- إذا كانت الصورة لطبق أو أكل، اذكر مكوناته
- اكتب كل مكون بشكل مختصر (كلمة أو كلمتين)

أجب فقط بقائمة المكونات باللغة العربية، كل مكون في سطر منفصل، بدون أرقام أو نقاط أو أي نص إضافي.
إذا لم تجد أي طعام في الصورة، أعد كلمة: لا_طعام`,
            },
          ],
        },
      ],
      config: { maxOutputTokens: 1024 },
    });

    const text = response.text ?? "";

    if (text.includes("لا_طعام") || text.trim() === "") {
      res.json({ ingredients: [] });
      return;
    }

    const ingredients = text
      .split("\n")
      .map((line: string) => line.trim())
      .filter((line: string) => line.length > 0 && !line.includes("لا_طعام"));

    res.json({ ingredients });
  } catch (err: unknown) {
    console.error("Error analyzing image:", err);
    const msg = err instanceof Error ? err.message : "حدث خطأ غير متوقع";
    res.status(500).json({ error: msg });
  }
});
