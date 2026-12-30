package com.polygo.sharestory

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.core.content.FileProvider
import expo.modules.kotlin.exception.CodedException
import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.functions.Queues
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.File

private const val INSTAGRAM = "com.instagram.android"
private const val ADD_TO_STORY = "com.instagram.share.ADD_TO_STORY"

private class ShareStoryException(reason: String) : CodedException(reason)

/** Abre la historia de Instagram con una imagen puesta (Sharing to Stories, de Meta) y copia texto. */
class ShareStoryModule : Module() {
  private val context: Context
    get() = appContext.reactContext ?: throw Exceptions.ReactContextLost()

  private fun storyIntent() = Intent(ADD_TO_STORY).setPackage(INSTAGRAM)

  private fun canOpen(intent: Intent) =
    intent.resolveActivity(context.packageManager) != null

  override fun definition() = ModuleDefinition {
    Name("ShareStory")

    AsyncFunction("isInstagramAvailable") {
      canOpen(storyIntent().setType("image/png"))
    }

    AsyncFunction("shareToInstagram") { uri: String, appId: String ->
      val path = Uri.parse(uri).path ?: throw ShareStoryException("no_image")
      val file = File(path)
      if (!file.exists()) throw ShareStoryException("no_image")
      val content = FileProvider.getUriForFile(
        context,
        "${context.packageName}.ShareStoryFileProvider",
        file
      )
      val intent = storyIntent()
        .setDataAndType(content, "image/png")
        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        .putExtra("source_application", appId)
      if (!canOpen(intent)) throw ShareStoryException("not_installed")
      context.grantUriPermission(INSTAGRAM, content, Intent.FLAG_GRANT_READ_URI_PERMISSION)
      appContext.throwingActivity.startActivityForResult(intent, 0)
    }.runOnQueue(Queues.MAIN)

    AsyncFunction("copyText") { text: String ->
      val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
      clipboard.setPrimaryClip(ClipData.newPlainText("PolyGo", text))
    }.runOnQueue(Queues.MAIN)
  }
}
