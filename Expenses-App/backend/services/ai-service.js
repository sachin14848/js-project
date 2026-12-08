const { GoogleGenAI } = require("@google/genai");

const getContent = async (content) => {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-3.1-flash-lite",
    input: content,
  });
  return interaction.output_text;
};

module.exports = {
  getContent,
};
