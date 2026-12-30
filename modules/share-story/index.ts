import { requireOptionalNativeModule } from 'expo';

interface ShareStoryNative {
  isInstagramAvailable(): Promise<boolean>;
  /** Abre la historia con la imagen (1080x1920, PNG). Falla si Instagram no está o no se abrió. */
  shareToInstagram(uri: string, appId: string): Promise<void>;
  copyText(text: string): Promise<void>;
}

/** null en una app compilada antes de este módulo: ahí queda el menú de compartir de siempre. */
export const ShareStory = requireOptionalNativeModule<ShareStoryNative>('ShareStory');
