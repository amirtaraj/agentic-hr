from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from ..config import settings

_client: AsyncIOMotorClient | None = None
_db: AsyncIOMotorDatabase | None = None


async def init_mongo() -> None:
    global _client, _db
    _client = AsyncIOMotorClient(settings.mongo_uri)
    _db = _client[settings.mongo_db]
    # touch the server to fail fast if mis-configured
    await _client.admin.command("ping")


async def close_mongo() -> None:
    global _client
    if _client is not None:
        _client.close()
        _client = None


def db() -> AsyncIOMotorDatabase:
    if _db is None:
        raise RuntimeError("Mongo not initialized — call init_mongo() first")
    return _db


# Collection accessors
def employees():
    return db()["employees"]


def requests_col():
    return db()["requests"]
