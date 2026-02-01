import { ref } from "vue";
import { storyHtmlTemplate } from "~/utils/template/storyTemplate";
export function useStoryGenerator() {
  const storyRef = ref<HTMLElement | null>(null);
  const isGenerating = ref(false);

  const generateAndDownload = async () => {
    if (!storyRef.value) return;

    isGenerating.value = true;

    try {
      const element = storyRef.value;

      const styles = Array.from(document.styleSheets)
        .map((styleSheet) => {
          try {
            return Array.from(styleSheet.cssRules)
              .map((rule) => rule.cssText)
              .join("\n");
          } catch (e) {
            return "";
          }
        })
        .join("\n");

      const computedStyle = window.getComputedStyle(element);
      const elementStyles = Array.from(computedStyle).reduce((acc, key) => {
        acc += `${key}: ${computedStyle.getPropertyValue(key)};`;
        return acc;
      }, "");

      const fullHtml = storyHtmlTemplate({ elementHtml: element.outerHTML, dynamicStyles: styles });

      const response = await fetch("/api/screenshot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          html: fullHtml,
          width: 1080,
          height: 1920,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate screenshot");
      }

      const data = await response.json();

      if (!data.success || !data.image) {
        throw new Error("Invalid response from server");
      }

      const link = document.createElement("a");
      link.download = `azik-story-${Date.now()}.png`;
      link.href = data.image;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      console.log("Успішно згенеровано!");
    } catch (err) {
      console.error("Помилка генерації:", err);
      alert("Помилка при генерації зображення: " + err);
    } finally {
      isGenerating.value = false;
    }
  };

  return {
    storyRef,
    isGenerating,
    generateAndDownload
  };
}
