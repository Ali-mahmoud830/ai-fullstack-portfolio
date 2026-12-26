"""Production-ready Async Telegram Bot Starter Template (python-telegram-bot v20+).

Supports inline keyboards, user onboarding state, and external webhook/AI hook.
"""
import logging
import os
from telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update
from telegram.ext import (
    ApplicationBuilder,
    CallbackQueryHandler,
    CommandHandler,
    ContextTypes,
    MessageHandler,
    filters,
)

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger(__name__)


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Send welcome menu with inline action buttons."""
    keyboard = [
        [InlineKeyboardButton("Check Status", callback_data="status")],
        [InlineKeyboardButton("Request Support", callback_data="support")],
    ]
    await update.message.reply_text(
        f"Welcome {update.effective_user.first_name}! Choose an option below:",
        reply_markup=InlineKeyboardMarkup(keyboard),
    )


async def handle_callback(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Handle inline button callbacks cleanly."""
    query = update.callback_query
    await query.answer()
    if query.data == "status":
        await query.edit_message_text("System operational. All automation workers online.")
    elif query.data == "support":
        await query.edit_message_text("Send your question here and our team will reply shortly.")


async def handle_text(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Route incoming user messages (plug OpenAI/Gemini or CRM lookup here)."""
    user_text = update.message.text.strip()
    await update.message.reply_text(f"Received: {user_text[:200]}")


def main() -> None:
    token = os.environ["TELEGRAM_BOT_TOKEN"]
    app = ApplicationBuilder().token(token).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CallbackQueryHandler(handle_callback))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_text))
    logger.info("Bot polling started...")
    app.run_polling()


if __name__ == "__main__":
    main()
