namespace MCFunctionNotice {
    export enum Language {
        //% block="Korean"
        Korean = 0,
        //% block="English"
        English = 1,
        //% block="Japanese"
        Japanese = 2
    }

    let language = Language.Korean;

    export function setLanguage(value: Language): boolean {
        if (value === language || (value !== Language.Korean &&
            value !== Language.English && value !== Language.Japanese)) return false;
        language = value;
        return true;
    }

    export function text(korean: string, english: string, japanese: string): string {
        if (language === Language.English) return english;
        if (language === Language.Japanese) return japanese;
        return korean;
    }

    /** Select a translated diagnostic without changing the recorded canonical message. */
    export function diagnosticText(message: string, korean?: string, japanese?: string): string {
        return text(korean || message, message, japanese || message);
    }

    export function format(template: string, args: string[]): string {
        let result = "";
        for (let index = 0; index < template.length; index++) {
            const token = template.charAt(index);
            if (token === "{" && template.charAt(index + 2) === "}") {
                const argument = "0123456789".indexOf(template.charAt(index + 1), 0);
                if (argument >= 0 && argument < args.length) {
                    result += args[argument];
                    index += 2;
                    continue;
                }
            }
            result += token;
        }
        return result;
    }
}
