import type { SchémaBd } from "@constl/interface/bds";
import { தேதி_நெடுவரிசை_அடையாளம் } from "@lassi-js/kili";

export const மொழிபெயர்ப்பு_அட்டவணை_அடையாளம் = "மொழிபெயர்ப்புகள்";

export const சாபி_நெடுவரிசை_அடையாளம் = "அடையாள சாபி";
export const மூல்_மொழி_நெடுவரிசை_அடையாளம் = "மூல் மொழி";
export const இலக்கு_மொழி_நெடுவரிசை_அடையாளம் = "இலக்கு மொழி";
export const மூல்_உரை_நெடுவரிசை_அடையாளம் = "மூல் உரை";
export const மொழிபெயர்ப்பு_நெடுவரிசை_அடையாளம் = "மொழிபெயர்ப்பு";

export const கிளிமூக்கு_மூல்_கூட்ட_அடையாளம் =
  "/constl/nuées/orbitdb/zdpuAn94dUjyHmjVbXXxi7g7QYWYfHWXk6nkWXAjdMRhbnTgC";

export const கிளிமூக்கு_தரவுத்தளம்_வார்ப்புரு: SchémaBd = {
  licence: "ODbl-1_0",
  tableaux: {
    [மொழிபெயர்ப்பு_அட்டவணை_அடையாளம்]: {
      cols: [
        {
          idColonne: சாபி_நெடுவரிசை_அடையாளம்,
        },
        {
          idColonne: மூல்_மொழி_நெடுவரிசை_அடையாளம்,
        },
        {
          idColonne: இலக்கு_மொழி_நெடுவரிசை_அடையாளம்,
        },
        {
          idColonne: மூல்_உரை_நெடுவரிசை_அடையாளம்,
        },
        {
          idColonne: மொழிபெயர்ப்பு_நெடுவரிசை_அடையாளம்,
        },
        {
          idColonne: தேதி_நெடுவரிசை_அடையாளம்,
        },
      ],
    },
  },
};
