export const KOOP = {

    core(respo){
        return {
            mode: "koop",
            behavior: this.behavior(respo),
            narrative: this.story(respo)
        };
    },

    behavior(respo){
        const MAP = {
            RUN8: "kooperativ",
            TMP: "stabilisierend",
            "3hit90": "reaktiv",
            dir: "ausrichtend",
            WpiR: "modulierend",
            MXU: "matrix‑orientiert",
            CLONE: "duplizierend",
            FAIL: "kritisch",
            "9vec3tor": "vektor‑basiert"
        };
        return MAP[respo] || "neutral";
    },

    story(respo){
        const MAP = {
            RUN8: "KOOP erkennt Laufzeit‑Kooperation.",
            TMP: "KOOP stabilisiert TMP‑Cache.",
            "3hit90": "KOOP reagiert auf Dreifach‑Impuls.",
            dir: "KOOP richtet Systemvektor aus.",
            WpiR: "KOOP moduliert W‑PIR‑Signal.",
            MXU: "KOOP optimiert Matrix‑Unit.",
            CLONE: "KOOP erkennt Duplikationspfad.",
            FAIL: "KOOP meldet kritischen Zustand.",
            "9vec3tor": "KOOP analysiert 9×3‑Vektor."
        };
        return MAP[respo] || "KOOP: unbekannter Impuls.";
    }
};
