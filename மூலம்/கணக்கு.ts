import type { Constellation } from "@constl/ipa";

import type { மொழிபெயர்ப்பு_அகராதி_வகை } from "./வகைகள்.js";

import { கிளிமூக்கு } from "./கிளிமூக்கு.js";
import { கிளிமூக்கு_மூல்_கூட்ட_அடையாளம் } from "./மாறிலிகள்.js";
import { ignorerNonDéfinis, suivreDeFonctionListe } from "@constl/utils-ipa";
import type { Oublier, Suivi } from "@constl/interface";

export class கணக்கு {
  _விண்மீன்?: Constellation;
  மூல்_கூட்டம்_அடையாளம்: string;

  constructor({
    விண்மீன்,
    மூல்_கூட்டம்_அடையாளம் = கிளிமூக்கு_மூல்_கூட்ட_அடையாளம்,
  }: {
    விண்மீன்?: Constellation;
    மூல்_கூட்டம்_அடையாளம்?: string;
  }) {
    this._விண்மீன் = விண்மீன்;
    this.மூல்_கூட்டம்_அடையாளம் = மூல்_கூட்டம்_அடையாளம்;
  }

  get விண்மீன்(): Constellation {
    if (!this._விண்மீன்)
      throw new Error(
        "இந்த செயலியைப் பயன்படுகிறதற்கு கிளிமூக்கு கணக்கை விண்மீனுடன் துவக்கவும்: `new கணக்கு({ விண்மீன் })`",
      );
    return this._விண்மீன்;
  }

  async திட்டத்தை_உருவாக்கு({
    பேற்றோர்,
  }: {
    பேற்றோர்?: string;
  } = {}): Promise<string> {
    return await கிளிமூக்கு.உருவாக்கு({
      விண்மீன்: this.விண்மீன்,
      பேற்றோர்: பேற்றோர் || this.மூல்_கூட்டம்_அடையாளம்,
    });
  }

  திட்டத்தைத்_திற({
    அடையாளம்,
    மூல்_மொழிபெயர்ப்புகள்,
    மூல்_மொழி,
  }: {
    அடையாளம்: string;
    மூல்_மொழிபெயர்ப்புகள்?: மொழிபெயர்ப்பு_அகராதி_வகை;
    மூல்_மொழி?: string;
  }): கிளிமூக்கு {
    return new கிளிமூக்கு({
      விண்மீன்: this.விண்மீன்,
      மூல்_மொழிபெயர்ப்புகள்,
      மூல்_மொழி,
      அடையாளம்,
    });
  }

  async என்_திட்டங்களைக்_கேள்ளு({ செ }: { செ: Suivi<string[]> }): Promise<Oublier> {
    return await suivreDeFonctionListe({
      fListe: async ({ fSuivreRacine }: { fSuivreRacine: Suivi<string[]> }) =>
        await this.விண்மீன்.nuées.suivreNuées({
          f: ignorerNonDéfinis(fSuivreRacine),
        }),
      fBranche: async ({
        fSuivreBranche,
        id: idNuée,
      }: {
        fSuivreBranche: Suivi<string | undefined>;
        id: string;
      }) => {
        return await this.விண்மீன்.nuées.suivreAscendants({
          idNuée,
          f: (பேற்றோர்கள்) =>
            fSuivreBranche(
              பேற்றோர்கள்.includes(this.மூல்_கூட்டம்_அடையாளம்) ? idNuée : undefined,
            ),
        });
      },
      f: செ,
    });
  }

  async நான்_பங்களிக்கும்_திட்டங்களை_கேள்ளு({
    செ,
  }: {
    செ: Suivi<string[]>;
  }): Promise<Oublier> {
    return await suivreDeFonctionListe({
      fListe: async ({ fSuivreRacine }: { fSuivreRacine: Suivi<string[]> }) => {
        return await this.விண்மீன்.bds.suivreBds({
          f: (தரவுத்தளங்கள்) => fSuivreRacine(தரவுத்தளங்கள் || []),
        });
      },
      fBranche: async ({
        id: தரவுத்தள_அடையாளம்,
        fSuivreBranche: fSuivreBrancheBds,
      }: {
        id: string;
        fSuivreBranche: Suivi<string[]>;
      }) => {
        return await suivreDeFonctionListe({
          fListe: async ({
            fSuivreRacine,
          }: {
            fSuivreRacine: Suivi<string[]>;
          }) => {
            return await this.விண்மீன்.bds.suivreNuées({
              idBd: தரவுத்தள_அடையாளம்,
              f: fSuivreRacine,
            });
          },
          fBranche: async ({
            id: idNuée,
            fSuivreBranche,
          }: {
            id: string;
            fSuivreBranche: Suivi<string | undefined>;
          }) => {
            return await this.விண்மீன்.nuées.suivreAscendants({
              idNuée,
              f: async (பேற்றோர்கள்) => {
                await fSuivreBranche(
                  பேற்றோர்கள்.includes(this.மூல்_கூட்டம்_அடையாளம்)
                    ? idNuée
                    : undefined,
                );
              },
            });
          },
          f: (அடையாளங்கள்: (string | undefined)[]) =>
            fSuivreBrancheBds(அடையாளங்கள்.filter((x) => !!x) as string[]),
        });
      },
      f: செ,
    });
  }

  async திட்டத்தை_நீக்கு({ அடையாளம் }: { அடையாளம்: string }) {
    await this.விண்மீன்.nuées.effacerNuée({ idNuée: அடையாளம் });
  }
}
