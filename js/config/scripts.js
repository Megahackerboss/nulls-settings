/**
 * Baza skryptów Lua dla Null's Brawl z obsługą wielu kategorii na skrypt.
 * Dostępne kategorie: 'robots' | 'cursed' | 'minigame' | 'fun' | 'crash'
 */
export const DEFAULT_SCRIPTS = [
  {
    id: "god",
    name: "God",
    categories: ["fun"],
    author: "ReareKit",
    desc: "Owner got much hp.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR5zwRNmOogXHkwhPZCzIVLQilJcZYb8VYZ3Jzx3w9dr92FarpJk29fV8PITH9EVfJ6kUiKpdE9E4YtAFQC0DqwjYehVmxxtqHk3fmLUwerRRUtw6earqX3PvEgCFLFkTdEhVg2BzYKpDAU5tM5Leaogf18EZeW1CkVUMiv6rSiK9gYvcQpExZOp5HaGbJpP1kfUZDxK3b8vNhYnLoOrQpUvC4MpNF6tP2PuScJ1amnVKZObCKbE9HRCgVnSgqG9ovarnJ8M5grRg7H45DZj005BZdSw5dXKSCQb7dnl0ORcHPzPU6KPKE9sdB8seVG3VdKJwKNFZ4Ty0D5GiJBNLyGF6j39EEvsHaf2zE5ohsLjPVymCiGUlATmENloLJdkfbXAiZlFE0h1WGMrvDFoCUqH0Cn7khTSNSbUTjvSnd720N4nRbef7&friendly=1&side=0"
  },
  {
    id: "tntpin",
    name: "Tnt pin",
    categories: ["cursed", "fun"],
    author: "ReareKit",
    desc: "If you use pin, then you spawn tnt.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6kIllVZnezRmL8JiPErpRpTs4NlOKd9jJ0fzLj67pfGNn9y210emqzhIH0r78gHALaVKH3uUGjDbBlgJezPUbrTuKlnZB19Wj1bU0syoLrUmHa2DMtogNysVY13ln43xzIOmAK3jtidTB7TPdLfR0xLgG8tPlZRQEhq2h1e3lJNW55RhV50irzQs17jU2ejLPEbmwKnQpyKLfDnIvhwdDHcU7oGwe6BTsxhoBzDOFnlpk0U8yCiOzlrSxfD4tZJbp4JTqDcBLykylYzgTKpz8mdKOvyJtmoLHP1JcP4pSHNCmIW8sjCaTxwc6sMtYpYKnsaFKALY7lcQR4KEdhuxvSuU9e514Qpb7rcfBnmd3h0NnRft1GEKxEA6fp0vZz4iteE1vRD9NW01wx38LJrq1vI6uqFeuyBS9lXCe7YNOV9FC96t1cz&friendly=1&side=0"
  },

  {
    id: "tntnomove",
    name: "Tnt no move",
    categories: ["cursed","fun"],
    author: "ReareKit",
    desc: "When you no move, you spawn tnt.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6kIlpYbHUNRtjRDVYLHFYcU50vwBynLcLKlLLOVoxSJ33kWKTnjkzRyc7p227934OolO79N6q2b5uu1IgZNJRCtRKh4ZKpXw2MMmhc5TVNJwVnNgwABqsLyJx9cGAULaFC2F1tZkv6TtmLjTdIsmZ0gj2kAdYESjipur3eVGA05VeChtJ4N8iZnQKZw7zmjfXPrBHZL2VoSl2uvAKZgwnc1rq1CV4SH2QR8w48Hq3yKP0pl66mfnOGegv9hcLDrFnb9Ru3BJeM26ScDcxUB3ekgvnB10Z637lN8YDMXUOtshlCAQdtIazW1jXdIMgdMsQyoM3t7PJX9KRdWVr069vu9Bdh6zq5CsA4xw0gdd8EEcXfq7BwC5oz4tgaKBfxD90QutBs6qz4RaXalXzkfg4yAqpc5miBuDc25xStgPcrOPEKSMw4D&friendly=1&side=0"
  },
  {
    id: "tetris",
    name: "tetris",
    categories: ["minigame"],
    author: "ReareKit",
    desc: "Idk bro just yes",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6kWZkIum5fMi0zJA3oSM1ULUcOsv589oJyrz0bESE54UvygX42Lsq08xsffOaHpyPvLjs1UshFNYIgNZG6XOxUYnwJbZ0X1CjcAhyH7Hpbujknhh5I01NBMXoyAAOw1GhEvJJkWDoYIPi1B7TdrRHcaVhFdnc7sCZV8y5pX9oa1sx72WfOvjT5s3Teq6I0SBZ8IbK7tiK7hMBSiHKGuBgCzCwjiByhgG0m6doaen3Y6x1tebJoNeUqDkir4Ahe5eOQpewQ3r0dN2jecbUYMVJRrqwSotVrnxkagnjwM6hoNK43d2ge805buweX9i8t2lj0Vls6MQUwLcpJleThd7kNoNN4VtUt6ewPiVbATd0SbvUCcOPqWfHFs9ItTtkLBoapHdfUvLTaIhfW8oPVRMPTO6xAhhwAFy9hOzeDLRUz7Sou2joIX&friendly=1&side=0"
  },

  {
    id: "snake1",
    name: "Snake1",
    categories: ["minigame"],
    author: "ReareKit",
    desc: "Snake move when you move(only owner).",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6kTpqnXreRVxo0jgUgFUeIHGfykP33qSqzbXjGYN1yeCB1oqkfwJrJlyaIh5eguAvaTTautGDYUczZfkeA6atz1w58vMv7wKHmyXXi0GEnmMRiEPLYCgrwp7mKfKNV97NYIMjSvnnV1vKj6wuNOfWbO6zvMrtfNbAGXPBLqCrdTpVc7UY615k1z9eeG5IrDmzvRQfE25oLA2a7RXfhpOzb1oENE368VywHzZdjbvNjoLD2qqdgvyiYGRwVWCSC7r6wtNfrMC81mVVhMJz9fET5aIqmAmfieVO6Ew41Ogz8u0lhMTXGAzNO6PkEnYtF1eZg4bT9ctutRdT0zd36JmKCTuZOP7YJ1ojN44kaICrmsJlHRTtqtbX1cH1oH1j8QwPveL2BMaUiyeR7JNqKTblEFmexN6DrbfuYqQH0LWinC5wU8Yr89&friendly=1&side=0"
  },
  {
    id: "snake2",
    name: "Snake2",
    categories: ["minigame"],
    author: "ReareKit",
    desc: "Snake move when you move, 2 snakes.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6kkR6pakCmPajm7aXYxrxdBnI5eJdPijWbshChZ8mmA21OkN4JicHkrvaYED1UlieZmMtXt5pTCs5r8QqhoRQxNtYbC1A7q4WyG0gUpiTxEPKi0ZnjPeLcbKxLcUpp9LUPPS8tq0ZoRMqC8jtdsj0vGYIjoxFt67gd2riN6tKuDfho5uwQ20rjk4USzmTKu1hMBZBNwQ0MyvnpjodQPRMTcwLtCmLoWCUl0aR7gD0xq3AD0xF7ah7xmcbuZb2dQ3cn7C6KHSedetXAQ5FXBsoNB4USKOHyLo5w8IRsYW7YuyMeD4wmCh2vvpnneZ2X9atmGGGeVy1kCwB0AVBhR5Pw7RDLGOW5KFfJ8HUez5pTaZ5Ocbrk8jAl0VlcemvB1wITPPcgPDWPjOZPfhcLahWMWndR8dya6qVW5gaeCFMvT6nYqVz9J&friendly=1&side=0"
  },

  {
    id: "boxpin",
    name: "Box Pin",
    categories: ["fun"],
    author: "RearKit",
    desc: "When you use pin then you spawn powercube with 4500hp in all game modes.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6kGLxQlkA7GNr80fg3qseHyF6iA4Ub33JB3OAalnsCDpCbKyAxJQiYfM5eNjpvnkHGd5dZf1uuDbyrZUwuE33dRw2TREt9IQ3yZj6XDmiu4ZglhLluGLlBqHGmBedzGMgluzAVPBOFNB2jKZHmcTQIRcl4ZZzmYIvJoelAUyzhJY9Sll2PAgqfclN8EYzKBQcRfLj5wjG1hnfN0hsbCQ6fG1Cj18UQSjUDYkNhLSdCVmN702eHVFkbW7Lq2v0b90Nk4l6NsMdE0uA2q6XX83TfeA3oTyhS1hJRxBBYa17FZ5aX9QeVNoxu65Hz37RqhWa7Es7gQ9xcnykHahlmk50ltkeo3QVrlKhb9OHT4NjEb8CME2aUOd6NzuSkWWENp5brpt4kzXxmlODJhbZVLomM0t9aRznyb9Aaj3pbjwDkhmkVt6W4b&friendly=1&side=0"
  },
  {
    id: "tntsec",
    name: "TNT every second",
    categories: ["fun","cursed"],
    author: "RearKit",
    desc: "ALl player spawn tnt every second.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6kTiaZ6d6ppLC3zXpad4NrG79QLqcCfkZeddgefTSF0sjRjGkuN7r18ZO4NgPPocWyfism0QlLVAdQDHnRH2pIVOTcDd6VwjCk6nJOOzyjivzMhowBTgCMzSRcfMGyjQi46FYaEfflf6a983yw8i9d26fSSX5mOTCCdaXg6YNgG1EwE9IZ0PuBJA6FYpxYNZgApCnXkIC7Bz0vDrXvjH2xGmd5ivqNWQQIOdaQbk3vBqMCKn7yKB2thwy6i2qHDV1NagRkPVIp9Buj7uoedDHJBXyX6MQljgCMv5yTY3iAjLutQksXdqHdPDEAAx10BKhokToJEwM9ol7VC8eCR8BjEl5jnnpl7U1yhvimpX8BcZyXlxsg5x9nlzIirwYDoTG5x3vruR6NmB7CIRRVSPtZ82Lr6tMCZW8sklK00hWZDqxYEMMd3&friendly=1&side=0"
  },

  {
    id: "godzillapin",
    name: "Godzilla Pin",
    categories: ["crash"],
    author: "RearKit",
    desc: "When you use emote, you spawn godzilla. (WARRNING: KILL GODZILLA IS CRASH)",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:5UMh5qpmlkBLH0Ex63rpjdc5304CIaKPQF2L1a8CnuC3SZWXjsMoqWhV98AO1kMMT1kTxL8SqwiBqAicMxfYEMiWAaBg8EnHFQ98PuAg4JGzKnLwvm61ng7H0blIwetaEAuA8hzVcFqFxVqo13fsgqw7XWXcFMVaHo3aGaXcuwRoMlpNzG9G6glPUUEwOBtfcaGI0wiH9ykfSebGzKym3WEtl4y0lvAtSrkkslzTxCVx5w1caLw0LFyWDfvO2gKutQSsj2VQBbpe86dlT9903li97tbXMkamyWVWaimacPWtOWi146eZEyxetWTxQmlDzn7BxGgRLrJNV0ehF8K0zEePMdaX3ESjDbLJSuM73dqVIaw1D3N9Hs7UYYWJbIyP1q58njzEtSI1MsGCDI3QOokOclfHCH8hzdis3zE5z6JwWG1Sn9EGc2XmaDGk4Ae0XnbtORyxBhmuEut7gPeFUGo3fGJzNMVElrVsJHszzQgbMLi1FAxPB8f5iJUITCZwIVBqvzuxryvR0tU0jyLluwl07kQgpFB5WUDkAIaFdyOiSb&friendly=1&side=0"
  },

  {
    id: "snake3",
    name: "Snake all players",
    categories: ["fun","minigame"],
    author: "RearKit",
    desc: "All players got snake, snake move when player move.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:5UMh5qpmlkBLH0Ex63rpjdc5304CIaKPQF2L1a8CnuC3SZWXjsMoqWhV98AO1kMMT1kTxL8SqwiBqAicMxfYEMiWAaBg8EnHFQ98PuAg4JGzKnLwvm61ng7H0Z4DnzCeSfSplGpWtG243Hil8TYiDqbnf2vcM16K7Cz7ZMQ5S0N0HjPnKtyayVaTLQlG1f7WSABp6K1gF3lqnzIXILPhIyrcfw1hT8ABZEFTnqi9aXBeKhj60VuuNOQSxk7SJ2lhIogh8ZlOQgOhjFyZAvMYz5mbeGbfxFWQkSHdxSBVA1dIXRWgCHr2sNMSf41eJlvFyz3L13CviesYDzq0fKZ5hvrkiBxBJ5tGr4NAf69pwrQuPtiBdZHCVAXtaVhvuXkgKBygf64ELV0k2qG8YZrXqVuY7rN5igpDg3McWqcfwQ7UqjMgfejJhsZbZdSYZom1i2pVx81wcunLuCz5TwamcjTnU1IWbIb9hZJY52fZvzH5MSVXRkTHEu3H7sbCRrNQotfHS7kvsOLtwERhfbCKT6TYYh3egoUikskeilglCBB1af&friendly=1&side=0"
  },
  {
    id: "robotsw",
    name: "Swarm Robots",
    categories: ["robots"],
    author: "Evserym",
    desc: "Spawn 2 boss robot",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR60sSPfkC50nUSVZxEECd3aqEjm9gCSJ1W8K8tqCye4082reBkmzxUT1UKU1cU7PaLQRDHmY0EPXdX2bTMtGl4GhrpSS2qXVyuU8rfWuMO9ESbGOgCPI1fr0bRoAZjd3kHrNbvAVHlQYYIO8qxkzYNTRr1axSCkiChdbVuF95vWyuh9ydd9tfjkoVSeERQey9tlFCJelQSaTwlsLnzUTDFcEaiWvH3iirtaTTnjs8DhaDgIRU6l6ZBcSLEfddOd2OKy8DDz2t8t5H4slTmgDpPjBLaoSvCGfmexl1xmWKHqGm8EpDu8lRiqWkbOfS3oMudMBn2f9tiFRM1BmPa9rgfUSAj1UgLq2YvjPgVA0CL4sk81ywuykknoaHAvEGKr1iq5WBtQHdJesON3lk8PLnl4GZwqPC9A4kNgLK3iitWhXoxjeyDy1&friendly=1&side=0"
  },

  {
    id: "crash1",
    name: "Crash",
    categories: ["crash"],
    author: "Evserym",
    desc: "Crash game when start.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR5zwRNmOr6JHJ4HljnH3EQLPqK4ItBUIIMrvNtInIITSUPDPBgyZalmBKUnsys8sa07BOI80rc5GOdHDLa1nitCeoYKLeOdWUGc3MGglh4theKcJDSMJy1QXmt6dN4OXO39m3oDEzQdjK5RTU2r0ApuWAKm8Ch3HHk2Om56xE8QAPVaxd2yuQ2buiTdCnpsdOC2DboUeXgbTWgt33SKEMMmojNSJVxorh3l80r5ssrhChi1l8C8LV36Rfs5BVKDxiOk6Y3HHlCS91rUADTg088nKIyZNGixAnBzsBR2HFl4HzWfbjaTJccIbgPJ7hz9oisEhjeSDyukl6DLcUB7iXaySeqJ2kyBfQeZM6ewpicWeEIu1zLYFpS54vgQNbcilRyWRbbmPfIWJuXBjw3Z1yfnH6P6VDS3pW0Nuxvand6Tw4cY3mSTN&friendly=1&side=0"
  },
  {
    id: "godboss",
    name: "God Robots",
    categories: ["cursed","robots"],
    author: "Evresym",
    desc: "Inf super, much boss with much hp, all players got much health.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6joJGEo5VtvHF7mdoj21pbtQPr7rxbzwaqGzQBvp0Yq7H8r8D6i2fRwRNxkgDMulMaVRxGS0p5bw4SUojEU7qTQQKWKzSGbM3rz0z9JKeJqY8bMp3PVfcSwEmVTfBcVEPnHlbWz4v6P1631mgx6Zc1LPlOSQe7PbGXxXNqgt2K5bU61pJqlEZm0BPnQOETGoyc9S8jUwsyCZcXfDB4ZgVqz2W6QEh4y7dvxvREvmwJVXFycSH5c2vCypNFrEVghbeQZCsI4hYY5RtdIzFpA79MYtMG4sjPOMiE4CZE6aa1YXZFjPJEZDeyDwjAiWCQiioygJ791Q8x9QMUubvjprOhwNOB1Tx0bF85f84ldnjwX2mhVp2P3MDvS1FSLfhJs6a6TrBg5JHca4MD2iHsMQTJdarhKFcovBrMj2RIZfVXRlsmMRkoX&friendly=1&side=0"
  },

  {
    id: "buffwalk",
    name: "Spawn buff when move",
    categories: ["fun","cursed"],
    author: "Evresym",
    desc: "When owner move, then spawn buff items.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6ky1eN8Se4uJFRrd4WNPyNsU0q1w3IjyNKMKym4JCLa1YqkgBHYKhpso22bSNRZ0X4jrLhyCmRRZFuuwnSlnhiXq5FYPyhuD96fUww3wT9tpL25sbQ2usAbCuKhLKmBKxZOHCJaEtI4R6Qefay5emsWwXdkIoBT39gaWuaPBsEYEa1Yhxw1RqHHe6YFzDq4xr1SYu84U2b2utixTMqU5LTbXMGfBlFz7oFBVXqQAhMXI5Pn1JKZevMyx5jW4V4R7UVRIXAJDT7WIWIFE5CFPJ50iFBcm6ZwkfxYtVLhjf24B0sFIUiKCzv3ux5SloTm4qWcleJ9edEgApJhBC5wmOD4v8CfVMYJRjXDZoskmXbZLbFh8Zar2a83CNyYlmxYmew0N9pB4vogYMh4SXIUosKw6irdXgxNUV0qBpKVSN6kbqtqixGn&friendly=1&side=0"
  },
  {
    id: "tntsec",
    name: "TNT every second",
    categories: ["fun","cursed"],
    author: "RearKit",
    desc: "ALl player spawn tnt every second.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:JxlzQjnzXO0NdYsfJKQLA5GPprhUrZWgeZN2nycsaVbk0TF0FyUYLRYYxXOz3bGChMlLdGYH04EWpTnIK0P7IyPT8ZrUaabf0oH3XUloCBB8sjID5fZrhUCR6kTiaZ6d6ppLC3zXpad4NrG79QLqcCfkZeddgefTSF0sjRjGkuN7r18ZO4NgPPocWyfism0QlLVAdQDHnRH2pIVOTcDd6VwjCk6nJOOzyjivzMhowBTgCMzSRcfMGyjQi46FYaEfflf6a983yw8i9d26fSSX5mOTCCdaXg6YNgG1EwE9IZ0PuBJA6FYpxYNZgApCnXkIC7Bz0vDrXvjH2xGmd5ivqNWQQIOdaQbk3vBqMCKn7yKB2thwy6i2qHDV1NagRkPVIp9Buj7uoedDHJBXyX6MQljgCMv5yTY3iAjLutQksXdqHdPDEAAx10BKhokToJEwM9ol7VC8eCR8BjEl5jnnpl7U1yhvimpX8BcZyXlxsg5x9nlzIirwYDoTG5x3vruR6NmB7CIRRVSPtZ82Lr6tMCZW8sklK00hWZDqxYEMMd3&friendly=1&side=0"
  },

  {
    id: "godzillapin",
    name: "Godzilla Pin",
    categories: ["crash"],
    author: "RearKit",
    desc: "When you use emote, you spawn godzilla. (WARRNING: KILL GODZILLA IS CRASH)",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:5UMh5qpmlkBLH0Ex63rpjdc5304CIaKPQF2L1a8CnuC3SZWXjsMoqWhV98AO1kMMT1kTxL8SqwiBqAicMxfYEMiWAaBg8EnHFQ98PuAg4JGzKnLwvm61ng7H0blIwetaEAuA8hzVcFqFxVqo13fsgqw7XWXcFMVaHo3aGaXcuwRoMlpNzG9G6glPUUEwOBtfcaGI0wiH9ykfSebGzKym3WEtl4y0lvAtSrkkslzTxCVx5w1caLw0LFyWDfvO2gKutQSsj2VQBbpe86dlT9903li97tbXMkamyWVWaimacPWtOWi146eZEyxetWTxQmlDzn7BxGgRLrJNV0ehF8K0zEePMdaX3ESjDbLJSuM73dqVIaw1D3N9Hs7UYYWJbIyP1q58njzEtSI1MsGCDI3QOokOclfHCH8hzdis3zE5z6JwWG1Sn9EGc2XmaDGk4Ae0XnbtORyxBhmuEut7gPeFUGo3fGJzNMVElrVsJHszzQgbMLi1FAxPB8f5iJUITCZwIVBqvzuxryvR0tU0jyLluwl07kQgpFB5WUDkAIaFdyOiSb&friendly=1&side=0"
  },

  {
    id: "snake3",
    name: "Snake all players",
    categories: ["fun","minigame"],
    author: "RearKit",
    desc: "All players got snake, snake move when player move.",
    link: "nullsbrawl://createAndJoinRoom?roomname=params:v2:5UMh5qpmlkBLH0Ex63rpjdc5304CIaKPQF2L1a8CnuC3SZWXjsMoqWhV98AO1kMMT1kTxL8SqwiBqAicMxfYEMiWAaBg8EnHFQ98PuAg4JGzKnLwvm61ng7H0Z4DnzCeSfSplGpWtG243Hil8TYiDqbnf2vcM16K7Cz7ZMQ5S0N0HjPnKtyayVaTLQlG1f7WSABp6K1gF3lqnzIXILPhIyrcfw1hT8ABZEFTnqi9aXBeKhj60VuuNOQSxk7SJ2lhIogh8ZlOQgOhjFyZAvMYz5mbeGbfxFWQkSHdxSBVA1dIXRWgCHr2sNMSf41eJlvFyz3L13CviesYDzq0fKZ5hvrkiBxBJ5tGr4NAf69pwrQuPtiBdZHCVAXtaVhvuXkgKBygf64ELV0k2qG8YZrXqVuY7rN5igpDg3McWqcfwQ7UqjMgfejJhsZbZdSYZom1i2pVx81wcunLuCz5TwamcjTnU1IWbIb9hZJY52fZvzH5MSVXRkTHEu3H7sbCRrNQotfHS7kvsOLtwERhfbCKT6TYYh3egoUikskeilglCBB1af&friendly=1&side=0"
  }
];

export const SCRIPT_CATEGORIES = [
  { id: "all", label: "ALL" },
  { id: "robots", label: "🤖 ROBOTS" },
  { id: "cursed", label: "💀 CURSED" },
  { id: "minigame", label: "🎮 MINIGAME" },
  { id: "fun", label: "🎉 FUN" },
  { id: "crash", label: "💥 CRASH" }
];