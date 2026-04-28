import type { Game } from './game.model';

function mock(
  id: number,
  title: string,
  slug: string,
  genre: string,
  publisher: string,
  developer: string,
  release_date: string,
  short_description: string,
  platform: string = 'PC (Windows)',
): Game {
  return {
    id,
    title,
    thumbnail: `https://www.freetogame.com/g/${id}/thumbnail.jpg`,
    short_description,
    genre,
    platform,
    publisher,
    developer,
    release_date,
    screenshots: [1, 2, 3].map((n) => ({ image: `https://www.freetogame.com/g/${id}/${slug}-${n}.jpg` })),
  };
}

const RAW_MOCKS: Game[] = [
  mock(540, 'Overwatch 2', 'overwatch-2', 'Shooter', 'Blizzard', 'Blizzard', '2022-10-04', 'Hero shooter 5v5 con eroi unici e mappe vibranti.'),
  mock(521, 'Genshin Impact', 'genshin-impact', 'MMOARPG', 'miHoYo', 'miHoYo', '2020-09-28', "Open-world action RPG con combattimento elementale e gacha."),
  mock(516, 'Apex Legends', 'apex-legends', 'Shooter', 'Electronic Arts', 'Respawn', '2020-11-04', 'Battle royale a squadre con leggende dalle abilità uniche.'),
  mock(452, 'Call of Duty: Warzone', 'call-of-duty-warzone', 'Shooter', 'Activision', 'Infinity Ward', '2020-03-10', "Battle royale massivo nell'universo Call of Duty."),
  mock(568, 'Marvel Rivals', 'marvel-rivals', 'Shooter', 'NetEase', 'NetEase', '2024-12-06', 'Hero shooter a squadre nel multiverso Marvel.'),
  mock(463, 'Path of Exile', 'path-of-exile', 'ARPG', 'Grinding Gear', 'Grinding Gear', '2013-10-23', 'ARPG dark con albero passivo gigantesco e leghe stagionali.'),
  mock(564, 'The Finals', 'the-finals', 'Shooter', 'Embark Studios', 'Embark Studios', '2023-12-07', 'FPS a squadre con arene completamente distruttibili.'),
  mock(549, 'Lost Ark', 'lost-ark', 'MMOARPG', 'Amazon Games', 'Smilegate RPG', '2022-02-11', 'MMO ARPG coreano con un continente sconfinato.'),
  mock(466, 'World of Tanks', 'world-of-tanks', 'Shooter', 'Wargaming', 'Wargaming', '2011-04-12', 'PvP MMO con centinaia di carri storici.'),
  mock(583, 'Throne and Liberty', 'throne-and-liberty', 'MMORPG', 'Amazon Games', 'NCSoft', '2024-10-01', 'MMORPG con assedi massivi e clima dinamico.'),
  mock(559, 'Honkai: Star Rail', 'honkai-star-rail', 'Strategy', 'miHoYo', 'miHoYo', '2023-04-26', "RPG sci-fi a turni dall'universo HoYoverse."),
  mock(511, 'Valorant', 'valorant', 'Shooter', 'Riot Games', 'Riot Games', '2020-06-02', 'FPS tattico 5v5 character-based di Riot.'),
  mock(518, 'Fortnite', 'fortnite', 'Shooter', 'Epic Games', 'Epic Games', '2017-09-26', 'Battle royale con costruzione e crossover infiniti.'),
  mock(443, 'Warframe', 'warframe', 'Shooter', 'Digital Extremes', 'Digital Extremes', '2013-03-25', 'Sci-fi cooperativo veloce con guerrieri Tenno.'),
  mock(497, 'Dauntless', 'dauntless', 'MMORPG', 'Phoenix Labs', 'Phoenix Labs', '2019-05-21', "Caccia a Behemoth co-op nell'epica Frattura."),
  mock(545, 'Smite', 'smite', 'MOBA', 'Hi-Rez', 'Hi-Rez', '2014-03-25', 'MOBA in terza persona con divinità mitologiche.'),
  mock(444, 'League of Legends', 'league-of-legends', 'MOBA', 'Riot Games', 'Riot Games', '2009-10-27', 'MOBA 5v5 più giocato al mondo.'),
  mock(472, 'Dota 2', 'dota-2', 'MOBA', 'Valve', 'Valve', '2013-07-09', 'MOBA profondo con oltre 120 eroi unici.'),
  mock(460, 'Hearthstone', 'hearthstone', 'Card Game', 'Blizzard', 'Blizzard', '2014-03-11', 'TCG online con eroi di Warcraft.'),
  mock(484, 'Eve Online', 'eve-online', 'MMORPG', 'CCP Games', 'CCP', '2003-05-06', 'MMO sandbox spaziale con economia da giocatori.'),
  mock(505, 'Star Wars: The Old Republic', 'swtor', 'MMORPG', 'EA', 'BioWare', '2011-12-20', "MMORPG narrativo nell'universo Star Wars."),
  mock(481, 'Guild Wars 2', 'guild-wars-2', 'MMORPG', 'NCSoft', 'ArenaNet', '2012-08-28', 'MMORPG con eventi mondo dinamici.'),
  mock(457, 'Black Desert Online', 'black-desert-online', 'MMORPG', 'Pearl Abyss', 'Pearl Abyss', '2016-03-03', 'MMORPG con combattimento action e grafica AAA.'),
  mock(448, 'Final Fantasy XIV', 'ffxiv', 'MMORPG', 'Square Enix', 'Square Enix', '2013-08-27', 'MMORPG narrativo nel mondo di Eorzea.'),
  mock(530, 'New World', 'new-world', 'MMORPG', 'Amazon Games', 'Amazon Games', '2021-09-28', "MMO d'avventura nelle Americhe soprannaturali."),
  mock(456, 'Trove', 'trove', 'MMORPG', 'Trion', 'Trion', '2015-07-09', 'MMORPG voxel sandbox stile blocchi.'),
  mock(523, 'Crossfire', 'crossfire', 'Shooter', 'Smilegate', 'Smilegate', '2007-05-03', 'FPS competitivo molto popolare in Asia.'),
  mock(526, 'PUBG: Battlegrounds', 'pubg', 'Shooter', 'Krafton', 'PUBG Corp', '2017-12-20', 'Il battle royale che ha definito il genere.'),
  mock(519, 'Naraka: Bladepoint', 'naraka-bladepoint', 'Battle Royale', 'NetEase', '24 Entertainment', '2021-08-12', 'Battle royale melee con parkour e arti marziali.'),
  mock(563, 'Diablo Immortal', 'diablo-immortal', 'MMOARPG', 'Blizzard', 'Blizzard', '2022-06-02', 'ARPG mobile e PC nel mondo di Sanctuary.'),
  mock(541, 'Tower of Fantasy', 'tower-of-fantasy', 'MMORPG', 'Hotta Studio', 'Hotta', '2022-08-11', 'MMO open-world sci-fi anime.'),
  mock(508, 'RuneScape', 'runescape', 'MMORPG', 'Jagex', 'Jagex', '2013-07-22', 'Storico MMORPG di Jagex, sempre vivo.'),
  mock(532, 'Old School RuneScape', 'osrs', 'MMORPG', 'Jagex', 'Jagex', '2013-02-22', 'Versione classica di RuneScape, voto della community.'),
  mock(454, 'Albion Online', 'albion-online', 'MMORPG', 'Sandbox Interactive', 'Sandbox Interactive', '2017-07-17', 'MMO sandbox cross-platform PvP.'),
  mock(539, 'Tarisland', 'tarisland', 'MMORPG', 'Tencent', 'Tencent', '2024-06-21', 'MMORPG fantasy classico in stile WoW.'),
  mock(584, 'Once Human', 'once-human', 'Survival', 'Starry Studio', 'Starry Studio', '2024-07-09', 'Open-world survival con orrori cosmici.'),
  mock(517, 'Splitgate', 'splitgate', 'Shooter', '1047 Games', '1047 Games', '2019-05-24', 'Arena shooter con portali à la Halo + Portal.'),
  mock(459, 'TERA', 'tera', 'MMORPG', 'En Masse', 'Bluehole', '2012-05-01', 'MMORPG action con combattimento mirato.'),
  mock(486, 'Aion', 'aion', 'MMORPG', 'NCSoft', 'NCSoft', '2009-09-22', 'MMORPG fantasy con ali e voli aerei.'),
  mock(489, 'Star Trek Online', 'star-trek-online', 'MMORPG', 'Cryptic', 'Cryptic', '2010-02-02', 'MMO ufficiale Star Trek con combattimento navale.'),
  mock(482, 'Neverwinter', 'neverwinter', 'MMORPG', 'Cryptic', 'Cryptic', '2013-06-20', 'MMORPG free-to-play nei Forgotten Realms.'),
  mock(525, 'Lord of the Rings Online', 'lotro', 'MMORPG', 'Standing Stone', 'Standing Stone', '2007-04-24', 'MMORPG nella Terra di Mezzo di Tolkien.'),
  mock(458, 'Heroes of the Storm', 'heroes-of-the-storm', 'MOBA', 'Blizzard', 'Blizzard', '2015-06-02', 'MOBA con eroi crossover Blizzard.'),
  mock(437, 'Magic: Legends', 'magic-legends', 'MMOARPG', 'Cryptic', 'Cryptic', '2021-03-23', "Action RPG nell'universo di Magic: The Gathering."),
  mock(490, 'Skyforge', 'skyforge', 'MMORPG', 'Allods', 'Allods', '2015-07-16', 'MMORPG sci-fi-fantasy con classi cambiabili.'),
  mock(506, 'TemTem', 'temtem', 'MMORPG', 'Crema', 'Crema', '2022-09-06', 'MMO collezionatore stile Pokémon.'),
  mock(469, 'Star Conflict', 'star-conflict', 'Shooter', 'Star Gem', 'Star Gem', '2013-07-23', 'Sparatutto spaziale PvP/PvE.'),
  mock(465, 'ArcheAge', 'archeage', 'MMORPG', 'Gamigo', 'XLGAMES', '2014-09-16', 'MMORPG sandbox con commercio navale.'),
  mock(531, 'Brawlhalla', 'brawlhalla', 'Fighting', 'Ubisoft', 'Blue Mammoth', '2017-10-17', 'Picchiaduro a piattaforme cross-play.'),
  mock(487, 'Rumbleverse', 'rumbleverse', 'Battle Royale', 'Epic Games', 'Iron Galaxy', '2022-08-11', 'Battle royale brawler 40-player.'),
  mock(573, 'MultiVersus', 'multiversus', 'Fighting', 'Warner Bros', 'Player First Games', '2024-05-28', 'Picchiaduro platform crossover Warner Bros.'),
];

const seen = new Set<number>();
export const MOCK_GAMES: readonly Game[] = RAW_MOCKS.filter((g) => {
  if (seen.has(g.id)) return false;
  seen.add(g.id);
  return true;
});
