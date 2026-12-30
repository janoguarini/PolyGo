import ExpoModulesCore
import UIKit

private final class ShareStoryException: GenericException<String>, @unchecked Sendable {
  override var reason: String { param }
}

/// Abre la historia de Instagram con una imagen puesta (Sharing to Stories, de Meta) y copia texto.
/// No toca las fotos: la imagen viaja por el portapapeles y vence a los 5 minutos.
public class ShareStoryModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ShareStory")

    AsyncFunction("isInstagramAvailable") { () -> Bool in
      guard let url = URL(string: "instagram-stories://share") else { return false }
      return UIApplication.shared.canOpenURL(url)
    }.runOnQueue(.main)

    AsyncFunction("shareToInstagram") { (uri: URL, appId: String, promise: Promise) in
      var target = URLComponents(string: "instagram-stories://share")
      target?.queryItems = [URLQueryItem(name: "source_application", value: appId)]
      guard let url = target?.url, UIApplication.shared.canOpenURL(url) else {
        promise.reject(ShareStoryException("not_installed"))
        return
      }
      guard let image = try? Data(contentsOf: uri) else {
        promise.reject(ShareStoryException("no_image"))
        return
      }
      UIPasteboard.general.setItems(
        [["com.instagram.sharedSticker.backgroundImage": image]],
        options: [.expirationDate: Date().addingTimeInterval(5 * 60)]
      )
      UIApplication.shared.open(url, options: [:]) { opened in
        if opened {
          promise.resolve(nil)
        } else {
          promise.reject(ShareStoryException("not_opened"))
        }
      }
    }.runOnQueue(.main)

    AsyncFunction("copyText") { (text: String) in
      UIPasteboard.general.string = text
    }.runOnQueue(.main)
  }
}
