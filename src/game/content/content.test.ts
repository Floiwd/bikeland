import { LOCAL_SCENES, sceneHere } from './scenesHere'
import { PLAYED, playedWord } from './playedWords'
import { AID_WORDS, WOUNDS } from './firstAid'
import { gamesRest, gamesToday, nextTrail } from './games'
import { NOTE } from './played'
import { CRAFTS, HARD, hardOpen, CRAFT_AT, CRAFT_TALK, PLAYS, craftGoal, craftRank, craftTitle, craftWon } from './crafts'
import { APART, FACTS, LABELS, dateOf, datesPlaced, facts, finishTimeline, laid, rightGap, timelineDone } from './timeline'
import { MUD, MUD_WRONG, WASHED, finishMud, lumps, mudDone, mudWashed } from './mud'
import { ALL_SHOTS, PRINTS, SCENES as VIEWS, keptPhoto, photoBack, finishPhotos, framed, gap, keepIn, missed, photosDone, photosTaken, shots } from './photos'
import { EATERS, napkinUp, napkinsUp } from './eaters'
import { NOTEBOOKS, isLearnt, notebook } from './notebooks'
import { CHANGES, COUNTER, ORDER_SIZES, SERVICE, finishOrders, orderRight, orders, ordersDone, ordersServed } from './orders'
import { CLOSE_CALLS } from './closeCalls'
import { BIKES_A_DAY, FAULTS, VERDICTS, bikes, bikesFixed, finishRepairs, repairsDone } from './repairs'
import { AUTOGRAPHS as RACERS } from './autographs'
import { REMATCH } from './rematch'
import { REMATCH_MARGIN, RIVALS, RIVAL_EVERY, isBeaten, rivalToday, rivalsBeaten } from './rivals'
import { ENCOUNTERS } from './encounters'
import { AGAIN } from './encounters2'
import { CLUES, FAST_FROM, FINISH, OUTCOMES, PILOT, fastOpen, hesitate, hasMet, pilotRank, canDescend, cleanDescents, descent, descents, finishDescent, freshWin, lastDescent } from './descent'
import { GESTURES, PERK_LINES, TALENT_LINES, elementGesture, gesture, upgradeGesture } from './gestures'
import { BRAVOS } from './bravos'
import { HOUSE_NAMES, houseName, houseStage, noteHouse } from './houseNames'
import { COMBO_LINES, comboLine } from './comboLines'
import { BULLETIN, bulletin, priceMood, tillTalk, TILL_TALK } from './bulletin'
import { TROPHY_TITLES, trophyTitle } from './trophyTitles'
import { FAREWELL, KEYS, goodbyes, handKeys, nextHeir } from './farewell'
import { PLACES, WORKSITE, placeOf, worksiteLine } from './places'
import { MAKERS, QUIZ_GEMS, QUIZ_SIZE, QUIZ_WORDS, finishQuiz, quiz, quizDone, quizGood } from './paperQuiz'
import { CAPSULE_DAYS, CAPSULE_GEMS, KEEPSAKES, announceCapsule, bury, capsuleWait, digUp, keepsakes, unearthedCount } from './capsule'
import { CRAVINGS, FLAVOR_GEMS, FLAVOR_REST, LAYERS, LUIGI_NO, craving, flavorWait, menuCount, serveFlavor, taste } from './flavors'
import { DINNERS, DINNER_GEMS, DINNER_REST, SEATS, TABLE_WISHES, dinnerCount, dinnerNow, seatDinner, solutions, sulking, tableWait } from './seating'
import { CAMP_GEMS, CAMP_REST, SMALL_CAMPS, VERSES, campNow, campSolutions, campWait, campsDone, pitchCamp, touching } from './pitchCamp'
import { CODES, DIALS, SAFES, SAFE_FAST, SAFE_GEMS, SAFE_REST, SIGNS, codeNow, compare, guesses, safeWait, safesOpened, trySafe } from './safes'
import { BELONGINGS, LOCKER_CALM, LOCKER_GEMS, LOCKER_REST, PAIRS, WHISPERS, lockerWait, lockersDone, shuffleLockers, sortLockers } from './lockers'
import { PANELS, PANEL_GEMS, PANEL_REST, PANEL_SPARE, STORED, lightPanels, panelWait, panelsDone, panelsNow, solvePanels, swing } from './panels'
import { CARVED, DISHES, TILT_GEMS, TILT_REST, balances, loadNow, setTable, tablesSet, tiltWait } from './tilt'
import { FILES, FILE_GEMS, FILE_REST, FILE_SIZE, WORDS, closeFile, fileNow, fileWait, jumble, plain, wordsKnown } from './lexicon'
import { PUZZLES, puzzlesFull, puzzlesHere } from './puzzles'
import { PIECE_GEMS, WHOLE, WHOLE_GEMS, WOOD, offerPiece, piecesGot, wholeSeen } from './puzzleEnds'
import { PLACES_AGAIN, VISIT_REST, groundOf, groundWord, placesVisited, visitPlace } from './placesAgain'
import { DARES, noteDare, rogerSays } from './dares'
import { LAST_DARES } from './dares3'
import { MORE_CALLS } from './coach2'
import { MADE_UP } from './madeUp'
import { groupWoe } from '../woes'
import { SECOND_LOOKS, noteRepair, openLook, tickLooks } from './secondLook'
import { PARDONS, tickPardons } from './pardons'
import { caredFor, noteCare, tended } from './care'
import { RAKE_STEPS, RAKE_TALES, countRake, rakeDays, rakeView } from './rakeStreak'
import { MORE_DARES } from './dares2'
import { LOCAL_CASES } from './mystery2'
import { CASES, MYSTERY_DAYS, MYSTERY_GEMS, MYSTERY_REST, accuse, casesClosed, casesSolved, culprit, lineUp, openCase, tickMystery } from './mystery'
import { CASE_TALK, MISSED_TALK, NICKNAMES, SOLVED_TALK, caseBack, caseTalk, lastCase, nickname } from './detective'
import { HOSTING, HOST_GEMS, HOST_TURNS, friends, host, hosting, isFriend } from './hosting'
import { BUMPS, FROM, HOLLOWS, LAPS, LAP_NEED, PUMPED, PUMPERS, REACH, TO, finishPump, goodLaps, heightAt, pumpDone, pumpLaps, push, speedAt } from './pump'
import { CAPUCINE, addStreak, bestStreak, nextDare, streak } from './pumpStreak'
import { CARD_EVERY as POST_EVERY, FIRST_CARDS, PENPALS, POSTCARDS, cardsFrom } from './postcards'
import * as HEADLINES from './headlines'
import { tickPostcards } from './postbox'
import { inviteRace, lastBeaten, RACE_BOOK, RACE_GEMS, RACE_M, finishRace, raceNext, raceSlope, raceTrace, racesWon } from './wheelRaces'
import { DOZERS, DOZER_KINDS, jumpedOver } from './wheelJumps'
import { RIDER_WAY, WHEEL_BOOK, keepRide, pickRider, riderBest, wheelRider } from './wheelRiders'
import { CLEAN, LEAP_BOOK, bestOf, LEAPS, LEAP_REST, LEAP_TALK, SPIN, airTime, finishLeaps, landing, leapBest, leapTurns, leapWait, leaper, takeoff } from './leap'
import { ENCORE_REST, FIRST, GROUPS_ON, ROUNDS, encoreBest, encoreCount, encoreWait, finishEncore, onStage, song } from './encore'
import { ASKED, TOY_CLUES, COLS, ROWS, TIDIED, TIDY_REST, finishTidy, mess, tidyBest, tidyCount, tidyWait } from './tidy'
import { outings } from './outings'
import { inWeather, KNACKS, daylight, hills, meters, slopeAt, start, step, type Bike } from './freewheel'
import { POSTS, PASS_GEMS, WHEEL_WORDS, finishWheel, inviteWheel, isPassed, nextPost, wheelBest, wheelDare, finishRide, SKY_SAYS, rides, slopeOf, slopeToday, STARS_AT, RIDE_GEMS, DARE_GEMS, type Feat } from './freewheelRun'
import { SHELVES, albumTotal, firstShelf, shelfReady } from './shelves'
import { TOY_TALES, toldToy } from './toys'
import { LODGE, LODGE_AT, lodgeOpen } from './lodge'
import { RECEIPTS, receipt, receiptText, signReceipt } from './receipts'
import { INVITES, invitePlay } from './invites'
import { SHOW, SHOW_AFTER, SHOW_GEMS, SHOW_LAST_GEMS, showRead, showTotal, showsDone, takeTicket, tickets } from './show'
import { SHOW_TOUR } from './showTour'
import { DELIVERIES, DROPS, NEAR_ENOUGH, PARCEL_REST, POSTED, TOP, WIDE, courier, dropped, finishParcels, landsAt, parcelBest, parcelCount, parcelWait, round } from './parcel'
import { ALL_KINDS, KINDS, WALL, fallen, markName, nextMark, wallDone } from './wall'
import { ALL_SKY, FIELD, SKY, SKY_MISS, SKY_REST, figure, finishSky, skyCount, skyDots, skyWait, tonight } from './sky'
import { BURIED_TALK, DINNER_TALK, DUE_TALK, ECHO_NEWS_2, FLAVOR_TALK, LOCKER_TALK, PANEL_TALK, SAFE_TALK, SONG_TALK, TABLE_TALK, WORD_TALK, NAPKIN_TALK, NOTEBOOK_TALK, PLACES_TALK, QUIZ_TALK, THANKS_TALK, echoes2 } from './echoes2'
import { CLUMSY_TALK, ECHO_NEWS, HOSTED_TALK, PUMP_TALK, SKY_TALK, echoes } from './echoes'
import { TOUR, TOUR_AFTER, TOUR_GEMS, TOUR_LAST_GEMS, TOUR_MIN, stampTour, tourCard, tourRead, tourTotal, toursDone } from './tour'
import { DAWN } from './dawnRides'
import { SHAPERS, shaperWord, trailMood } from './shapers'
import { MORE_SHAPER } from './shapers2'
import { SEEN_HERE, seenHere } from './seenHere'
import { RANKS, newRank, rankOf } from './ranks'
import { introduce } from './staff'
import { CONSTRUCTIBLES } from '../data'
import { BUILDING_OPENINGS, REOPENINGS, TRAIL_OPENINGS, openBuilding, openTrail, trailOpeningImg } from './openings'
import { EVENING_DOG, EVENING_PLAIN, EVENING_SCENES, EVENING_STAFF, eveningWord } from './evening'
import { REQUESTS, requestLine } from './requests'
import { PODIUM_NOTES, podiumImg } from './podiums'
import { CONTRACTS } from '../contracts'
import { describe, expect, it } from 'vitest'
import { BUILDINGS, COMBOS, ELEMENTS, EVENTS, LEVEL_XP, LOTS, MAP, MONTHS, PISTES, REVENUE_BUILDINGS, STYLE, WEATHER, WORLDS } from '../data'
import { deserialize, newGame, serialize, type GameState } from '../state'
import * as sim from '../sim'
import { LOCAL_DILEMMAS } from './localDilemmas'
import { MARTHE_DILEMMAS } from './martheDilemmas'
import { TRACE_DILEMMAS } from './traceDilemmas'
import { LOAN_DILEMMAS } from './loanDilemmas'
import { LAST_DILEMMAS } from './lastDilemmas'
import { COW_DILEMMAS, ECHO_DILEMMAS, FAR_FIRSTS, ISLET_DILEMMAS } from './farStories'
import { DRUM_DILEMMAS, FIR_DILEMMAS, INN_DILEMMAS } from './farStories2'
import { HOLE_DILEMMAS } from './holeDilemmas'
import { decisionTold, recall, toBeContinued } from './recall'
import { REPORT_FROM, SUBJECTS, VERDICTS as SCHOOL_WORDS, report, reportsDone, writeReport } from './margaux'
import { HERE as QUIET_HERE, INSTANTS, QUIET_HOUR, instants, noteTold, quietMoment } from './quietDays'
import { MEETINGS, MEET_GAP, meetPeople, meetingsHere, met } from './meetings'
import { STAR_REST, pickStar } from './starInvite'
import { polish } from './polish'
import { RESTARTS, RESTART_DILEMMAS } from './restartDilemmas'
import { FIRSTS, FIRST_DAY, FIRST_DILEMMA, FIRST_DILEMMAS } from './firstDilemmas'
import { TALES, taleDone, talePages, talePathsLeft, taleSteps } from './storybook'
import { MORE_SEQUELS } from './sequelDilemmas2'
import { LEGACY_DILEMMAS } from './legacyDilemmas'
import { PENPAL_DILEMMAS } from './penpalDilemmas'
import { DILEMMAS, choiceCost, dilemmaById, eligible, outcomeChips, planDilemma, resolveDilemma, tickDilemma, LONG_STORIES } from './dilemmas'
import { contentStartDay, eventPossible, rollEvent } from './index'
import { CHRONICLE_LENGTH, STORY_LENGTH, activeEffects, addJournal, ambassadors, contentDemand, spoken } from './state'
import { STORIES, currentChapter, finishChapter, isAmbassador } from './stories'
import { STARS } from '../events'
import { seeded } from '../testing'
import { AT_SERVICE, GROUP_LINES, WANTS, from, shuffled } from './crowdLines'
import { RACER_TALK, meetRacer, racerOf, racersMet } from './racerTalk'
import { REGULARS, REGULAR_FROM, REGULAR_HOUR, chaptersOf, regularToday, storyDone, talkRegular, welcomeRegular } from './regulars'
import { ASKS, ASK_FROM, ASK_GEMS, ASK_HOUR, ASK_IMGS, answer, askImg, askToday, isAsking, question, welcomeAsker, wellTold } from './askers'
import { ALL_MORE } from './askers2'
import { CANYON_REGULARS, ISLE_REGULARS } from './regulars2'
import { GROUP_PHOTOS, GROUP_PHOTO_GEMS, PHOTO_WAIT, groupPhotos, shootGroup, waves } from './groupPhoto'
import { MEMOIRS, MEMOIR_PAGES, ROGER_PAGES, chapterHeard, countTour, lastPage, marcelPages, pageLabel, pagesLeft } from './memoirs'
import { HINTS, WARMUP, WARMUP_HERE, warmupLine } from './warmup'
import { BROCHURES } from './brochure'
import { PITCHES, pitchOf } from './pitches'
import { RIDDLES, SAYS, shaperIdea } from './ideas'
import { COMPET_TIERS } from '../events'
import { POSTERS, TIER_WORDS } from './racePosters'
import { HANDBOOK } from './handbook'
import { GOODNIGHTS, goodnight, rememberTalk } from './goodnights'
import { RECAP_MAX, recap } from './recap'
import { ELEMENT_GLANCES, LOCAL_PARKING, PARKING_GLANCES, elementGlance, parkingGlance } from './glances'
import { NO_GEMS, NO_MONEY, REFUSAL_WORDS, refusal, whereToFind } from './refusals'
import { EPILOGUES, EPILOGUE_DAYS, EPILOGUE_GEMS, epiloguesRead, markEnd, tickEpilogues } from './epilogues'
import { PLAQUES, PLAQUES_OF, PLAQUE_AT, PLAQUE_GEMS, PLAQUE_IMGS, plaquesOn, runsKey, screwPlaques } from './plaques'
import { CLIENTS_FAR } from './clientsFar'
import { CLIENTS_ALPES, CLIENT_AT, CLIENT_GEMS, clientTier, clientsKey, rememberClients } from './clients'
import { eventEffects, eventText } from './eventEffects'
import { crowdReasons } from './crowdReasons'
import { MORE_BULLETIN, MORE_TILL } from './daily2'
import { COMPLAINTS, NOTHING_WRONG, complaint } from './complaints'
import { COURSES, COURSE_WORDS, courseDone, courseWord, nextCourse } from './courses'
import { MATTER, WORKS, workDone, workName } from './reinforce'
import { ALL_LIT, LIGHTS, LIGHT_IMG, RELIGHT, lightUp } from './lights'
import { CAMPAIGNS, launchCampaign, nextCampaign, runningCampaign } from './campaigns'
import { TILL_FINDS, tillFind } from './tillFinds'
import { KEEPERS, keeperLine } from './keepers'
import { KEEPER_DAYS } from './keepers2'
import { STAFF_DAYS, staffDay } from './staffDays'
import { MONTH_TALES, announceMonth, monthPull, monthTale } from './months'
import { MORE_MONTH_TALES } from './months2'
import { MOMENTS } from './landmarks2'
import { LANDMARKS, again, landmarksSeen, placesOf, touchLandmark } from './landmarks'
import { PERK_TALES, TALENT_TALES, tale } from './perkTales'
import { UPGRADE_TALES, upgradeTale } from './upgradeTales'
import { CREWS, crewNote } from './crewNotes'
import { MORE_CREW } from './crewNotes2'
import { MORE_MONTHS } from './monthGoals2'
import { MONTH_GEMS, MONTH_KINDS, claimMonthGoal, monthGoal, monthGoalReady, startMonthGoal } from './monthGoals'
import { BOSS_TALK, BUSY, EVENT_TALK, MONTH_TALK, NOON, QUIET, STAR_SEEN, dayTalk, monthTalk } from './riderDay'
import { MORE_MONTH_TALK, STAR_SIGHTED } from './riderDay2'
import { LOYAL_WORDS } from './loyalWords'
import { MORE_LOYAL } from './loyalWords2'
import { STAR_RETURNS, starAgain, starArrives } from './starReturns'
import { MORE_RETURNS } from './starReturns2'
import { CROWNS, crownAhead, crownWords } from './crowns'
import { TIP_MAX, TIP_WORDS, tip, tipWords } from './tips'
import { DUOS, DUO_GEMS, crossPaths, duoSeen } from './duos'
import { ROUND_GEMS, claimRounds, rounds, roundsReady } from './rounds'
import { STAR_GEMS, STAR_TALK, meetStar } from './starTalk'
import { DUEL_DAYS, DUEL_FINAL_GEMS, DUEL_GEMS, DUEL_KINDS, DUEL_LOST, DUEL_WINS, DUEL_WON, boast, duel, duelLosses, duelWins, friendWins, friendly, tickDuel } from './duel'
import { ADVICE, FRIEND_BOASTS, FRIEND_GEMS } from './friendly'
import { ALL_ITEMS, FIND_CHANCE, LOST_ITEMS, RETURN_GEMS, findItem, isFound, isReturned, isThanked, returnItem, thankYou, thanked } from './lostfound'
import { THANKS, THANKS_AFTER, THANKS_GEMS, THANKS_REST } from './thanks'
import { NAME_DILEMMA, schedulePainter, setParkName } from './parkname'
import { NAME_MAX, cleanName } from './state'
import { BELL_GEMS, BELL_GOAL, LIVE_END, LIVE_START, LIVE_STEPS, PASSAGE, bellThanks, canRing, finalOrder, followed, isLive, livePassage, ring, startFinal } from './raceLive'
import { STYLES, TRAIN_AGAIN, TRAIN_FULL, VOICES as PRO_VOICES, lastWord, phoneCall, setTraining, startList, training } from './coach'
import { LOCAL_EXCUSES, EXCUSES, EXCUSE_DAILY, excusesHeard, fallenAt, hasStory, hearExcuse } from './excuses'
import { PLOYS, counterPloy, ployOf } from './ploys'
import { BANTER, BANTER_EVERY, overhear, overheard } from './banter'
import { TRAIL_IDEAS, applyTrailNames, nameTrail, originalName, trailIdea } from './trailnames'
import { ELSEWHERE, FIRST_DAYS, FIRST_MOMENTS, NEW_PARK, firstDays } from './firstdays'
import { STAMPS, WISHES } from '../../ui/content/cardWords'
import { REPLIES, REPLY_GEMS, canReply, replied, sendReply } from './smallads'
import { CLUES_OF, clueFor } from './clues'
import { MORE_CLUES } from './clues2'
import { VOWS, VOWS_A_YEAR, VOW_DAYS, VOW_GEMS, activeVow, checkVow, inviteVow, takeVow, vowChoices, vowCount, vowYear } from './vows'
import { PORTRAITS, RETRO_FROM_DAY, RETRO_GEMS, closeRetro, inviteRetro, retro, retroSeen, retroYear } from './retro'
import { STAR_COMBOS } from './starCombos'
import { SPOTTED_IMGS, spottedImg, SPOTTED_TITLES, HERE, SPOTTED, SURPRISES, SURPRISE_HOUR, announceSurprise, pickSurprise, surprise, surprisesFound, tagsRead } from './surprises'
import { PLACED, TAGS, TAG_LAST_GEMS } from './tags'
import { PARCELS, SANTA_DAYS, SANTA_FIRST, SANTA_GEMS, guessSanta, parcelImg, santaDone, santaNext, santaOut, suspects } from './secretSanta'
import { GIFTS, HOLIDAYS, MOVABLE, giftGems, giftImg, giftIndex, greetDate, holidayOf, openGift } from './holidays'
import { BACK } from './tripsAgain'
import { lastTrip, BAGS, BAD_BAG_GEMS, FIRST_TRIP_GEMS, GOOD_BAG_GEMS, TRIPS, away, offers, readyToGo, sendBus, tickTrips, tripRank, tripsSeen } from './trips'
import { MORE_AHEAD } from './ahead2'
import { LAST_AHEAD } from './ahead3'
import { REAL_LINES, realLine, realTalk } from './realDays'
import { MONTH_LINES } from './realMonths'
import { MORE_SEEN, MORE_THEME, PARK_TALK, say } from './parkTalk'
import { AHEAD, PLACE, SEEN, THEME } from './riderLines'
import { FEATS, FEAT_GEMS, NOTARY, notaryNote, announce, attempt, checkFeat, featRank, featsOpen } from './feats'
import { ALL_NIGHTS, NIGHTS, NIGHT_GEMS, NIGHT_HOUR, nightAgain, nightMoment, nightsAgain, nightsSeen } from './nights'
import { NIGHTS_AGAIN, WHITE_NIGHT } from './nightsAgain'
import { PRONO_FIELD, PRONO_WIN, favourites, myProno, pronoScore, rogerProno, setProno, settleProno } from './pronos'
import { CARES, TRICKS, TRICK_GEMS, careDog, dogBond, dogMood, learned, scheduleDog, secretsRead } from './dog'
import { SECRET, SECRET_GEMS, secretAt } from './dogSecret'
import { VISITS, VISIT_GEMS, invited, payVisit, visitKey, visited } from './visits'
import { CARD_EVERY, CARD_GEMS, HEIRS, LATER_CARDS, LAST_CARD_GEMS, formerParks, tickCards } from './heirs'
import { AUTOGRAPHS, SIGN_GEMS, autographs, signPodium, signed } from './autographs'
import places from '../saisons.json'
import { PARTY_DAY, PARTY_GEMS, PUBLICS, SLOTS, nextPublic, partyReport, planParty, posters, preparing, programReady, tickParty } from './festival'
import { SEQUELS } from './treasure2'
import { thirdHunt } from './treasure3'
import { CHEST_GEMS, CLUE_GEMS, HUNTS, SEQUEL_AFTER, sequel, secondClues, third, thirdClues, TREASURE_KEY, announceTreasure, currentHunt, dig, hunt, riddle, treasureDone } from './treasure'
import { DIGEST, MAX_HINTS, MAX_WAITING, condense, upNext } from './digest'
import { CLAIMS, CLAIM_GEMS, MONITORS, MONITOR_GEMS, announceMonitors, claimWaiting, claimsDone, claimsRight, currentClaim, judge } from './monitors'
import { DIPLOMA_GEMS, LESSONS, MENTION_GEMS, PUPILS, RIGHT_GEMS, announcePupil, currentPupil, graduates, hasMention, lessonWaiting, lessonsDone, teach, tips } from './pupils'
import { PUPIL_SEEN } from './thoughts'
import { MORE_CROWD } from './crowdLines2'
import { AGAIN_GEMS, FAUNA, PHOTO_GEMS, announceAnimal, photoToday, sighting, snapAnimal, species, talesDone } from './animals'
import { ANIMAL_TALES, TALE_GEMS, TALE_PHOTOS } from './animalTales'
import type { Rider } from '../state'
import { INSPECTOR_HERE, MORE_BOASTS, MORE_MISS, MORE_VERDICTS, MORE_WORDS, PARTY_NEAR, inTurn } from './returning'
import { consolation } from './partners'
import { CHAR_COUNT, CRITERIA, GUIDE_DAYS, disguise, guideReport, isInspector, nextVisit, publishGuide, sapins, unmask, unmasked } from './guide'
import { DEEDS, scheduleDeeds } from './deeds'
import { DEED_DILEMMAS } from './deedDilemmas'
import { MARGAUX_DILEMMAS } from './margauxDilemmas'
import { isBuilt } from '../sim'
import { DAY_EVENTS } from './dayEvents'
import { EVENT_LINES } from './eventLines'
import { ECHO_EVENTS } from './dayEvents3'
import { NOTES, absenceNote } from './absence'
import { STAFF_DILEMMAS, STAFF_LEVEL, staffVisits } from './staffDilemmas'
import { STAFF, STAFF_STEPS, staffLines, staffNext } from './staff'
import { ELEMENT_MAX, GEM_PERKS, MANAGER_MAX, TALENTS, TROPHIES } from '../progress'
import { VOICES, starLooks, starReview } from './starReviews'
import { MORE_VOICES } from './starReviews2'
import { MILESTONES, MILESTONES_OF, checkMilestones, milestoneImg } from './milestones'
import { CHRONICLES_2 } from './chronicles2'
import { CHRONICLES_3 } from './chronicles3'
import { CHRONICLES_4 } from './chronicles4'
import { ANIMALS } from './animals'
import { CHRONICLES_5 } from './chronicles5'
import { CHRONICLES_6 } from './chronicles6'
import { CHRONICLES, chronicleOf, chronicleReady, chronicleStep, finishChronicleChapter, finishedTomes } from './chronicles'
import { REVIEW_TEMPLATES, reviewText, writeReviews } from './guestbook'
import { EVENT_REVIEWS, RACE_CROWD, raceToday } from './raceTalk'
import { MORE_REVIEWS } from './reviews2'
import { SAGAS, sagaTalk } from './sagaEchoes'
import { MORE_SAGA_TALK } from './sagaTalk2'
import { LISTENERS, PIECES, TASTES, convinced, convincedCount, listenerNow, piecesNow, tailorToday, tell, whisper } from './tailored'
import { ALL_NOTES, NOTES as MOTS, NOTES_END, NOTES_END_GEMS, NOTE_GEMS, NOTE_MISS_GEMS, deliver, noteChoices, noteSent, noteToday, notesSent } from './littleNotes'
import { ADS, ANGLES, SAGA, TIPS, article, toldByPaper, weekStory, writeGazette } from './gazette'
import { MORE_SAGA, MORE_UNES } from './gazette3'
import { LOCAL_UNES, STORY_UNES } from './gazette4'
import { LEGEND_IMGS, LEGENDS, LEGEND_GEMS, legendKnown, legendNext, teaser, tellLegends } from './legends'
import { loyalGroups, LETTERS, LOYAL_GEMS, LOYAL_VISITS, MADE_UP_REP, groupLetter, happyVisits, mailbox } from './letters'
import { GROUPS } from '../bookings'
import { riderAt, riderThought, thoughtsOf } from './thoughts'
import { ELEMENT_LORE, SOUVENIR_LORE } from './lore'
import { SOUVENIRS, hasSouvenir } from './souvenirs'
import { ALBUM, albumReady, claimAlbum, noteAlbum, pageCount } from './album'
import { AWARDS, PRIZES, giveAwards } from './awards'
import { REMEMBERED, ceremony, writePage } from './yearbook'
import { MARGINS } from './margins'
import { CEREMONIES, SEASON_TITLES } from './yearbook2'
import { MORE_WORDS_SAID } from './awards2'
import { markLabel, noteRecord, recordBoard, winningMark } from './records'
import { TRIP_DILEMMAS } from './tripDilemmas'
import { TRAIL_DILEMMAS } from './trailDilemmas'
import { GROUP_DILEMMAS } from './groupDilemmas'
import { STAR_DILEMMAS } from './starDilemmas'
import { THEME_DILEMMAS } from './themeDilemmas'
import { SEASON_THEMES, THEME_ARRIVAL, announceTheme, nextParkTheme, seasonTheme } from './seasons'
import { TEAM, parkTeam } from './team'
import { FORMATS, PROS, SCENES, announceFormat, formatOpen, nextFormat, closeSeason, courseFit, raceAllowed, raceStory, recordRace, runRace, sponsorPro, standings } from './races'
import { ALL_OBJECTIVES, OBJECTIVES } from '../objectives'
import { DAILIES, checkDaily, rollDaily } from '../daily'
import { SCENES as PHOTO_SCENES } from './photos'
import { MEN, WORRIED, benchFaces } from './benchFaces'
import { LOCAL_REVIEWS_AGAIN, REVIEWS_AGAIN } from './reviews3'
import { goodTrails } from './goodTrails'
import { BOX_DILEMMAS } from './boxDilemmas'
import { AFTERMATH, ENDS_OF, NEWS_AFTER, newsId } from './aftermath'
import { WORDS_HERE, toldHere } from './wordsHere'
import { ONCE, TIPS_FAR, onceWords } from './tipsHere'
import { STAR_PERK } from '../events'
import atlas from '../atlas.json'
import { STAR_FRIENDS } from './starFriends'
import { STAR_HERE, starHere } from './starHere'
import { starWords } from './starTalk'
import { STAR_WORDS } from './starWordsHere'
import { scenesHere } from './hostingHere'
import { FIRST_LONG, closeness } from './dilemmas'
import { STAFF_WORDS } from './staffWordsHere'
import { TRAIL_WORDS } from './trailWordsHere'
import { YEAR_WORDS } from './yearWordsHere'
import { CREW_WORDS } from './crewWordsHere'
import { DAY_WORDS } from './dayWordsHere'
import { SEASON_WORDS } from './seasonWordsHere'
import { LEGACY_WORDS } from './legacyWordsHere'
import { SEQUEL_WORDS } from './sequelWordsHere'
import { DEED_WORDS } from './deedWordsHere'
import { EVENT_LINES_HERE, eventLines } from './eventLinesHere'
import { EVENT_WORDS, eventsHere } from './eventWordsHere'
import { GLANCES_HERE } from './glancesHere'
import { HOUSES_HERE, housesHere } from './housesHere'
import { HOUSE_NAMES_HERE, namesHere } from './houseNamesHere'
import { RANKS_HERE, ranksHere } from './ranksHere'
import { knowsWay } from './state'
import { CASE_ALONE } from './mystery'
import { VISIT_WORDS } from './visitWordsHere'
import { SEQUEL_DILEMMAS } from './sequelDilemmas'
import { SEASON_DILEMMAS } from './seasonDilemmas'
import { TEAM_DILEMMAS } from './teamDilemmas'
import { LIFE_DILEMMAS } from './lifeDilemmas'
import { RACE_DILEMMAS } from './raceDilemmas'
import { MORE_BUILDING_DILEMMAS } from './buildingDilemmas2'
import { BUILDING_WORDS } from './buildingWordsHere'
import { BUILDING_DILEMMAS } from './buildingDilemmas'
import { GROUP_WORDS } from './groupWordsHere'

const files = new Set(Object.keys(import.meta.glob('/public/art/**/*.png')))
const exists = (k: string) => files.has(img(k))
const img = (k: string) => `/public/art/${k.startsWith('ico-') ? 'ui/' : ''}${k}.png`

describe('événements du jour', () => {
  it('identifiants uniques et icônes présentes', () => {
    expect(new Set(EVENTS.map((e) => e.id)).size).toBe(EVENTS.length)
    for (const e of EVENTS) if (e.icon) expect(exists('ico-' + e.icon), e.icon).toBe(true)
  })
  it('chaque mois et chaque météo a au moins trois événements possibles dès le niveau 1', () => {
    const s = newGame()
    for (let m = 0; m < MONTHS.length; m++) for (const w of Object.keys(WEATHER)) {
      s.day = 1 + m * 4
      s.weather = w as typeof s.weather
      expect(EVENTS.filter((e) => eventPossible(s, e)).length).toBeGreaterThanOrEqual(3)
    }
  })
  it('un écho attend trois jours après son histoire, et chaque histoire existe', () => {
    for (const e of ECHO_EVENTS) {
      expect(dilemmaById(e.after!), e.id).toBeTruthy()
      const s = newGame(), local = { ...e, world: undefined }
      s.totalDays = 30
      expect(eventPossible(s, local), e.id).toBe(false)
      s.content.seen[e.after!] = 28
      expect(eventPossible(s, local), e.id).toBe(false)
      s.content.seen[e.after!] = 27
      expect(eventPossible(s, local), e.id).toBe(true)
      s.content.dilemma = e.after! // pas encore répondu
      expect(eventPossible(s, local), e.id).toBe(false)
    }
  })
  it('chaque bâtiment qu’on construit a son événement, qui l’attend', () => {
    for (const b of Object.keys(BUILDINGS) as (keyof typeof BUILDINGS)[]) if (b !== 'caisse') expect(EVENTS.some((e) => e.needs === b), b).toBe(true)
    const s = newGame()
    s.reputation = 100
    for (const e of EVENTS.filter((x) => x.id.startsWith('bat-') && !isBuilt(s, x.needs!))) expect(eventPossible(s, { ...e, weather: undefined }), e.id).toBe(false)
  })
  it('un jour gris a ses propres événements', () => {
    for (const w of ['pluie', 'orage', 'nuageux'] as const) expect(EVENTS.filter((e) => e.weather?.includes(w) && !e.weather.includes('soleil')).length, w).toBeGreaterThanOrEqual(w === 'orage' ? 4 : 5)
  })
  it('les riders ont deux phrases à eux sur chaque événement, et les disent ce jour-là', () => {
    expect(Object.keys(EVENT_LINES).sort()).toEqual(EVENTS.map((e) => e.id).sort())
    const all = Object.values(EVENT_LINES).flat()
    expect(new Set(all).size).toBe(all.length)
    for (const x of all) { expect(x.length, x).toBeLessThanOrEqual(115); expect(x).not.toMatch(/['"]/) }
    const s = newGame()
    s.event = 'compet'
    const said = new Set(Array.from({ length: 30 }, (_, id) => dayTalk(s, { id })).flat())
    for (const x of EVENT_LINES.compet) expect(said.has(x), x).toBe(true)
  })
  it('au canyon et sur l’île, les riders ont aussi leurs mots sur les événements communs', () => {
    const all = Object.values(EVENT_LINES).flat()
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(EVENT_LINES_HERE[w]).sort(), w).toEqual(Object.keys(EVENT_WORDS[w]).sort())
    for (const w of ['canyon', 'ile'] as const) for (const [id, l] of Object.entries(EVENT_LINES_HERE[w])) {
      expect(EVENT_WORDS[w][id], id).toBeTruthy()
      all.push(...l)
      for (const x of l) { expect(x.length, x).toBeLessThanOrEqual(115); expect(x).not.toMatch(/['"]|sapin|vache|neige|forêt|vallée|marmotte/) }
      expect(eventLines(id, w).length, id).toBeGreaterThan(1)
      expect(eventLines(id, 'alpes')).toEqual(EVENT_LINES[id])
    }
    expect(new Set(all).size).toBe(all.length)
  })
  it('un même événement ne revient pas avant six jours', () => {
    const s = newGame()
    const last: Record<string, number> = {}
    for (s.totalDays = 1; s.totalDays < 400; s.totalDays++) {
      const id = rollEvent(s)
      if (!id) continue
      if (last[id]) expect(s.totalDays - last[id]).toBeGreaterThanOrEqual(6)
      last[id] = s.totalDays
    }
    expect(Object.keys(last).length).toBeGreaterThan(5)
  })
})

describe('décisions', () => {
  it('données valides : images, suites existantes, un choix gratuit ou bon marché', () => {
    expect(new Set(DILEMMAS.map((d) => d.id)).size).toBe(DILEMMAS.length)
    const uses = new Map<string, number>()
    for (const d of DILEMMAS) uses.set(d.img, (uses.get(d.img) ?? 0) + 1)
    for (const [scene, n] of uses) if (scene.startsWith('histoires/')) expect(n, scene).toBeLessThanOrEqual(5) // une scène prêtée à trop de décisions ne raconte plus rien
    for (const d of DILEMMAS) {
      expect(exists(d.img), d.img).toBe(true)
      expect(d.choices.length).toBeGreaterThanOrEqual(2)
      expect(Math.min(...d.choices.map((c) => c.cost ?? 0)), d.id).toBeLessThanOrEqual(0.05)
      for (const c of d.choices) for (const o of [c.out, c.risk?.out]) if (o?.then) expect(dilemmaById(o.then[0]), o.then[0]).toBeTruthy()
    }
    const linked = new Set(DILEMMAS.flatMap((d) => d.choices.flatMap((c) => [c.out.then?.[0], c.risk?.out.then?.[0]])))
    for (const d of DILEMMAS) if (d.followUp && !Object.values(FIRSTS).includes(d.id) && !RESTARTS.includes(d.id) && !d.group && !d.staff && !d.deed && !d.trip) expect(linked.has(d.id), d.id).toBe(true)
  })
  it('les suites lointaines arrivent des semaines après, jamais avant qu’on ait oublié', () => {
    for (const d of MORE_SEQUELS) {
      const from = DILEMMAS.flatMap((x) => x.choices.flatMap((c) => [c.out, c.risk?.out])).filter((o) => o?.then?.[0] === d.id)
      expect(from.length, d.id).toBeGreaterThan(0)
      for (const o of from) expect(o!.then![1], d.id).toBeGreaterThanOrEqual(20)
      expect(d.text + d.choices.map((c) => c.label + c.text).join(), d.id).not.toMatch(/['"]|sapin|vache|neige|forêt|vallée|marmotte/)
    }
  })
  it('les histoires à embranchements vont toujours jusqu’au bout, quels que soient les choix', () => {
    for (const [story, first, length, last] of [[MARTHE_DILEMMAS, 'marthe1', 6, ['marthe6a', 'marthe6b']], [TRACE_DILEMMAS, 'trace1', 4, ['trace4a', 'trace4b']], [LOAN_DILEMMAS, 'pret1', 5, ['pret5a', 'pret5b']], [LAST_DILEMMAS, 'dernier1', 5, ['dernier5a', 'dernier5b']], [HOLE_DILEMMAS, 'trou1', 5, ['trou5a', 'trou5b']], [BOX_DILEMMAS, 'case1', 5, ['case5a', 'case5b']], [ECHO_DILEMMAS, 'reponse1', 5, ['reponse5a', 'reponse5b']], [ISLET_DILEMMAS, 'ilot1', 5, ['ilot5a', 'ilot5b']], [COW_DILEMMAS, 'file1', 5, ['file5a', 'file5b']], [FIR_DILEMMAS, 'pot1', 5, ['pot5a', 'pot5b']], [INN_DILEMMAS, 'relais1', 5, ['relais5a', 'relais5b']], [DRUM_DILEMMAS, 'tambour1', 5, ['tambour5a', 'tambour5b']]] as const) {
      const ends = new Set<string>(), met = new Set<string>()
      const walk = (id: string, steps: number) => {
        met.add(id)
        const d = story.find((x) => x.id === id)!
        const outs = d.choices.flatMap((c) => [c.out, ...(c.risk ? [c.risk.out] : [])])
        if (outs.every((o) => !o.then)) { expect(steps, id).toBe(length); ends.add(id); return }
        for (const o of outs) walk(o.then![0], steps + 1)
      }
      walk(first, 1)
      expect([...ends].sort()).toEqual(last)
      expect(met.size).toBe(story.length)
      const words = story.map((d) => d.title + d.text + d.choices.map((c) => c.label + c.text)).join()
      expect(words).not.toMatch(/['"]/)
      if (!story[0].world?.includes('alpes')) expect(words).not.toMatch(/sapin|vache|neige|forêt|vallée|marmotte/)
    }
  })
  it('un mois après la fin, chaque grande histoire donne de ses nouvelles, et le récit les garde', () => {
    expect(Object.keys(ENDS_OF).map((x) => TALES.find((t) => t.first === x || t.first.startsWith(x))?.first).sort()).toEqual(TALES.map((t) => t.first).sort())
    for (const [first, ends] of Object.entries(ENDS_OF)) {
      const d = dilemmaById(newsId(first))!, start = dilemmaById(first) ?? dilemmaById(first + '1')!
      expect(d.world, first).toEqual(start.world)
      for (const id of ends) expect(dilemmaById(id)!.choices.every((x) => !x.out.then), id).toBe(true)
      expect(exists(d.img), d.img).toBe(true)
      const words = [d.title, d.text, ...d.choices.flatMap((x) => [x.label, x.text])].join(' ')
      expect(words, first).not.toMatch(/['"]/)
      if (!start.world?.includes('alpes')) expect(words, first).not.toMatch(/sapin|vache|neige|forêt|vallée|marmotte/)
    }
    const s = newGame(), t = TALES.find((x) => x.first === 'case1')!, seen = s.content.seen
    seen.case1 = 1; seen.case2a = 4; seen.case3 = 8; seen.case4 = 13; seen.case5a = 19
    s.totalDays = 19 + NEWS_AFTER - 1; s.content.followUps = []; scheduleDeeds(s)
    expect(s.content.followUps).toEqual([])
    const left = talePathsLeft(s, t)
    s.totalDays++; scheduleDeeds(s); scheduleDeeds(s)
    expect(s.content.followUps).toEqual([{ id: 'nouvelles-case1', day: s.totalDays + 1 }])
    expect(recall(s, 'nouvelles-case1')).toMatchObject({ title: dilemmaById('case5a')!.title, tale: 'case1', days: NEWS_AFTER })
    expect(recall(s, 'case5a')).toMatchObject({ tale: undefined, episode: 5 })
    seen['nouvelles-case1'] = s.totalDays + 1
    expect(talePages(s, t).at(-1)!.id).toBe('nouvelles-case1')
    expect([taleDone(s, t), talePathsLeft(s, t)]).toEqual([true, left])
  })
  it('les longues histoires existent toutes, et se croisent une fois les trois finies', () => {
    for (const id of LONG_STORIES) expect(dilemmaById(id)?.followUp, id).toBeUndefined()
    const s = newGame(), d = dilemmaById('croisee')!, seen = s.content.seen
    seen.marthe6b = 20; seen.trace4a = 30; seen.pret4 = 38
    expect(eligible(s, d)).toBe(false)
    seen.pret5b = 40
    expect(eligible(s, d)).toBe(true)
    seen.croisee = 41
    expect(eligible(s, d)).toBe(false)
  })
  it('une suite rappelle le choix d’avant et compte ses épisodes', () => {
    const s = newGame(), c = s.content
    s.money = 1e6; s.totalDays = 10
    const play = (id: string, choice: number, rnd = 0.99) => { c.dilemma = id; c.seen[id] = s.totalDays; const r = resolveDilemma(s, choice, rnd)!; s.totalDays += 4; return r }
    expect(recall(s, 'pret1')).toBeNull()
    expect(toBeContinued(play('pret1', 1).out)).toBe(true)
    const b = dilemmaById('pret1')!
    expect(recall(s, 'pret2b')).toEqual({ title: b.title, days: 4, episode: 2, label: b.choices[1].label, text: b.choices[1].text })
    play('pret2b', 0); play('pret3', 0, 0) // le risque a mal tourné : c'est ce texte-là qu'on rappelle
    expect(recall(s, 'pret4')).toMatchObject({ episode: 4, text: dilemmaById('pret3')!.choices[0].risk!.text })
    delete c.counters['choix:pret3'] // une partie commencée avant ce rappel
    expect(recall(s, 'pret4')).toEqual({ title: dilemmaById('pret3')!.title, days: 4, episode: 4 })
    play('pret4', 0)
    expect(toBeContinued(play('pret5a', 0).out)).toBe(false)
    expect(c.counters['choix:pret5a']).toBe(0)
  })
  it('les grandes histoires se relisent en entier, sans dévoiler la suite', () => {
    expect(TALES.filter((t) => !t.world).map((t) => t.first)).toEqual(LONG_STORIES)
    for (const t of TALES) expect(dilemmaById(t.first), t.first).toBeDefined()
    for (const id of FAR_FIRSTS) expect(TALES.find((t) => t.first === id)?.world, id).toBe(dilemmaById(id)!.world![0])
    const s = newGame(), c = s.content, t = TALES.find((x) => x.first === 'pret1')!
    s.money = 1e6
    const play = (id: string, choice: number) => { c.dilemma = id; c.seen[id] = s.totalDays; resolveDilemma(s, choice, 0.99); s.totalDays += 4 }
    expect(talePages(s, t)).toEqual([])
    c.dilemma = 'pret1'; c.seen.pret1 = 1
    expect(talePages(s, t)).toEqual([]) // pas encore répondu
    play('pret1', 2); play('pret2c', 1)
    expect(talePages(s, t).map((p) => p.label)).toEqual([dilemmaById('pret1')!.choices[2].label, dilemmaById('pret2c')!.choices[1].label])
    expect(taleDone(s, t)).toBe(false)
    delete c.counters['choix:pret2c'] // un épisode vécu avant que les choix soient gardés
    play('pret3', 1); play('pret4', 1); play('pret5b', 0)
    expect(talePages(s, t).map((p) => p.id)).toEqual(['pret1', 'pret2c', 'pret3', 'pret4', 'pret5b'])
    expect(talePages(s, t)[1].label).toBeUndefined()
    expect(taleDone(s, t)).toBe(true)
    expect(talePathsLeft(s, t)).toBe(3)
  })
  it('une nouvelle partie a sa première décision dès le deuxième jour, et sa suite deux jours après', () => {
    const s = newGame(), c = s.content
    s.totalDays = FIRST_DAY
    planDilemma(s)
    expect(c.dilemmaNext).toBe(FIRST_DILEMMA)
    s.time = c.dilemmaAt; tickDilemma(s)
    expect(resolveDilemma(s, 0)).not.toBeNull()
    s.totalDays += 2; planDilemma(s)
    expect(c.dilemmaNext).toBe('margaux2a')
    const next = newGame() // un nouveau parc : on se connaît déjà
    next.totalDays = FIRST_DAY; next.prestige.count = 1; planDilemma(next)
    expect(next.content.dilemmaNext).toBeNull()
    for (const [w, id] of Object.entries(FIRSTS)) {
      const d = dilemmaById(id)!
      for (const x of d.choices) expect(dilemmaById(x.out.then![0])!.world, id).toEqual(d.world)
      if (w !== 'alpes') expect(d.world).toEqual([w])
    }
    for (const d of FIRST_DILEMMAS) for (const x of d.choices) expect(x.cost, x.label).toBeUndefined()
  })
  it('la relecture élide devant un prénom et emboîte les guillemets', () => {
    expect(polish('Avis de Iñaki Etxeberria')).toBe('Avis d’Iñaki Etxeberria')
    expect(polish('Il paraît que Océane suit le chien de Hippolyte.')).toBe('Il paraît qu’Océane suit le chien d’Hippolyte.')
    for (const t of ['La canne à pêche de Hina', 'Le monde Idéal', 'Une borne de UCI', '« Un » et « deux »', '« pas fermé', 'Il dit « oui » « ']) expect(polish(t)).toBe(t)
    expect(polish('« Il m’a dit « bonjour ». » +3 gemmes.')).toBe('« Il m’a dit “bonjour”. » +3 gemmes.')
  })
  it('deux grandes histoires terminées finissent par se croiser, une fois', () => {
    const firsts = TALES.map((t) => t.first), common = TALES.filter((t) => !t.world).map((t) => t.first)
    for (const m of MEETINGS) {
      expect(m.of.every((id) => firsts.includes(id)), m.title).toBe(true)
      expect(exists(m.img), m.img).toBe(true)
      expect(m.title.length).toBeLessThanOrEqual(45); expect(m.text.length, m.text).toBeLessThanOrEqual(215)
      expect(m.title + m.text).not.toMatch(/['"]/)
      if (m.of.every((id) => common.includes(id))) expect(m.title + m.text).not.toMatch(/sapin|vache|neige|forêt|vallée|marmotte|montagne/)
    }
    for (let i = 0; i < common.length; i++) for (let j = i + 1; j < common.length; j++) expect(MEETINGS.some((m) => m.of.includes(common[i]) && m.of.includes(common[j])), common[i] + common[j]).toBe(true)
    for (const w of ['alpes', 'canyon', 'ile']) expect(MEETINGS.filter((m) => m.of.some((id) => TALES.find((t) => t.first === id)!.world === w)).length, w).toBeGreaterThanOrEqual(5)
    const s = newGame(), seen = s.content.seen
    s.totalDays = 100; s.news = []
    for (const id of ['marthe1', 'marthe2', 'marthe3a', 'marthe4', 'marthe5', 'marthe6a', 'trace1', 'trace2a', 'trace3']) seen[id] = 50
    meetPeople(s)
    expect(s.news).toEqual([])
    seen.trace4a = 60; meetPeople(s); meetPeople(s)
    expect(met(s).map((m) => m.of)).toEqual([['marthe1', 'trace1']])
    s.totalDays += MEET_GAP; meetPeople(s)
    expect(s.news.length).toBe(1)
    expect(meetingsHere().length).toBe(23)
  })
  it('un jour sans annonce a son petit instant, un seul, jamais un jour animé', () => {
    const all = [...INSTANTS, ...Object.values(QUIET_HERE).flat()]
    expect(new Set(all.map((x) => x.text)).size).toBe(all.length)
    for (const x of all) { expect(exists(x.img), x.img).toBe(true); expect(x.title.length).toBeLessThanOrEqual(45); expect(x.text.length, x.text).toBeLessThanOrEqual(170); expect(x.title + x.text).not.toMatch(/['"]/) }
    for (const x of INSTANTS) expect(x.title + x.text).not.toMatch(/sapin|vache|neige|forêt|vallée|marmotte|montagne/)
    for (const w of Object.values(QUIET_HERE)) expect(w.length).toBe(INSTANTS.length / 6)
    expect(instants().length).toBe(INSTANTS.length * 7 / 6)
    const s = newGame()
    s.totalDays = 30; s.time = QUIET_HOUR * 60; s.starToday = null; s.event = null; s.news = []
    quietMoment(s); quietMoment(s)
    expect(s.news.map((n) => n.title)).toEqual([instants()[0].title])
    s.news = []; s.totalDays++; noteTold(s); quietMoment(s)
    expect(s.news).toEqual([])
    s.totalDays++; s.starToday = STARS[0].id; quietMoment(s)
    expect(s.news).toEqual([])
    s.starToday = null; s.time = (QUIET_HOUR + 1) * 60; quietMoment(s)
    expect(s.news).toEqual([])
  })
  it('une star ne revient pas avant une semaine', () => {
    const s = newGame()
    s.totalDays = 100
    STARS.forEach((x, i) => { s.stars[x.id] = { visits: 1, day: i < 2 ? 100 - STAR_REST : 98 } })
    for (let i = 0; i < 40; i++) expect(STARS.slice(0, 2).map((x) => x.id)).toContain(pickStar(s))
    for (const x of STARS) s.stars[x.id].day = 99
    expect(STARS.map((x) => x.id)).toContain(pickStar(s)) // toutes venues : la place reste prise
  })
  it('les trois parcs suivants commencent chacun par leur décision, une seule fois', () => {
    RESTARTS.forEach((id, i) => {
      const s = newGame(), c = s.content
      s.prestige.count = i + 1; s.totalDays = 60; s.day = FIRST_DAY
      planDilemma(s)
      expect(c.dilemmaNext).toBe(id)
      s.time = c.dilemmaAt; tickDilemma(s)
      expect(resolveDilemma(s, i % 2)).not.toBeNull()
      s.totalDays += 2; s.day += 2; planDilemma(s)
      expect(c.dilemmaNext).toBe(dilemmaById(id)!.choices[i % 2].out.then![0])
      c.dilemmaNext = null; s.day = FIRST_DAY
      planDilemma(s)
      expect(c.dilemmaNext).not.toBe(id)
    })
    for (const d of RESTART_DILEMMAS) for (const x of d.choices) expect(x.cost, x.label).toBeUndefined()
    const s = newGame()
    s.prestige.count = 1; s.year = 2; s.day = FIRST_DAY; s.totalDays = 60; planDilemma(s)
    expect(s.content.dilemmaNext).not.toBe(RESTARTS[0])
  })
  it('chaque bâtiment qu’on construit amène au moins une décision', () => {
    for (const b of Object.keys(BUILDINGS) as (keyof typeof BUILDINGS)[]) if (b !== 'caisse') expect(DILEMMAS.some((d) => d.needs === b && !d.followUp), b).toBe(true)
  })
  it('chaque montagne a ses histoires à elle, et leur suite reste sur la même montagne', () => {
    for (const w of ['alpes', 'canyon', 'ile']) expect(LOCAL_DILEMMAS.filter((d) => !d.followUp && d.world?.[0] === w), w).toHaveLength(3)
    for (const d of LOCAL_DILEMMAS) for (const c of d.choices) for (const o of [c.out, c.risk?.out]) if (o?.then) expect(dilemmaById(o.then[0])!.world).toEqual(d.world)
  })
  it('chaque issue s’applique sans casser l’état', () => {
    for (const d of DILEMMAS) d.choices.forEach((c, i) => {
      for (const rnd of [0, 0.999]) {
        const s = newGame()
        s.money = 1e6
        s.content.dilemma = d.id
        const cost = choiceCost(s, c)
        const r = resolveDilemma(s, i, rnd)!
        expect(r.cost).toBe(cost)
        expect(Number.isFinite(s.money)).toBe(true)
        expect(s.reputation).toBeLessThanOrEqual(100)
        expect(s.content.dilemma).toBeNull()
        expect(s.content.journal).toHaveLength(1)
        outcomeChips(s, r.out)
      }
    })
  })
  it('refuse un choix trop cher, et la suite arrive le jour prévu', () => {
    const s = newGame()
    s.money = 0
    s.content.dilemma = 'agriculteur'
    expect(resolveDilemma(s, 0)).toBeNull()
    expect(s.content.dilemma).toBe('agriculteur')
    s.money = 5000
    resolveDilemma(s, 0)
    s.totalDays += 5
    planDilemma(s)
    expect(s.content.dilemmaNext).toBe('agriculteur2')
    s.time = s.content.dilemmaAt
    tickDilemma(s)
    expect(s.content.dilemma).toBe('agriculteur2')
  })
  it('un effet augmente l’affluence puis se termine', () => {
    const s = newGame()
    s.reputation = 70
    const before = sim.expectedRiders(s)
    s.content.effects.push({ label: 'test', demand: 50, until: s.totalDays + 1 })
    expect(sim.expectedRiders(s)).toBeGreaterThan(before * 1.4)
    s.totalDays += 2
    expect(activeEffects(s)).toHaveLength(0)
    expect(sim.expectedRiders(s)).toBe(before)
  })
})

describe('compatibilité des sauvegardes', () => {
  it('une ancienne partie sans contenu se charge, une partie récente garde le sien', () => {
    const old = JSON.parse(serialize(newGame()))
    delete old.content
    expect(deserialize(JSON.stringify(old))!.content.journal).toEqual([])
    old.content = { journal: 'abîmé', flags: null, lastDilemma: 'x' }
    expect(deserialize(JSON.stringify(old))!.content).toEqual(newGame().content)
    const s = newGame()
    s.content.dilemma = 'chien'
    s.content.flags.mascotte = true
    expect(deserialize(serialize(s))!.content).toEqual(s.content)
  })
})

describe('histoires des stars', () => {
  it('chaque star a quatre chapitres mesurables, tous réalisables dans un parc complet', () => {
    expect(Object.keys(STORIES).sort()).toEqual(STARS.map((x) => x.id).sort())
    const s = newGame()
    for (const id of Object.keys(STORIES)) {
      expect(STORIES[id]).toHaveLength(STORY_LENGTH)
      expect(currentChapter(s, id)).toBeUndefined() // pas encore venue
      for (const c of STORIES[id]) { const [a, b] = c.progress(s); expect(b).toBeGreaterThan(0); expect(a).toBeLessThanOrEqual(b) }
    }
    for (const p of PISTES) {
      const st = s.pistes[p.id]
      st.open = true; st.lit = true
      st.slots = st.slots.map((_, i) => ({ verte: ['virage', 'bosses'], bleue: ['bosses', 'table', 'virage', 'northshore'], rouge: ['northshore', 'rockgarden', 'drop', 'wallride', 'drop'], noire: ['northshore', 'rockgarden', 'drop', 'gap', 'wallride'] })[p.level][i % (p.level === 'verte' ? 2 : p.level === 'bleue' ? 4 : 5)])
    }
    const lots = Object.values(s.lots).filter((l) => !l.building)
    ;(['cafe', 'snack', 'atelier', 'secours', 'ecole', 'pumptrack', 'lavage', 'toilettes', 'piquenique', 'location', 'bureau', 'parcenfants', 'airbag', 'telecabine', 'camping', 'hebergement'] as const).forEach((b, i) => {
      lots[i].building = b
      for (const u of Object.keys(s.buildings[b].levels)) s.buildings[b].levels[u] = 3
    })
    s.content.counters.races = 7
    s.lastDay = { ...s.today, riders: 400, satisfaction: 95 }
    for (const id of Object.keys(STORIES)) {
      s.stars[id] = { visits: 1 }
      for (let k = 0; k < STORY_LENGTH; k++) expect(finishChapter(s, id, id), `${id} chapitre ${k + 1}`).toBeTruthy()
      expect(isAmbassador(s, id)).toBe(true)
      expect(finishChapter(s, id, id)).toBeNull()
    }
    expect(ambassadors(s)).toBe(STARS.length)
    s.content.effects = []
    expect(contentDemand(s)).toBeCloseTo(1 + STARS.length * 0.03)
  })
})

describe('éléments de piste', () => {
  it('chaque élément a une image, un style, et entre dans au moins un combo', () => {
    for (const e of ELEMENTS) {
      expect(exists(e.id), e.id).toBe(true)
      expect(STYLE[e.id], e.id).toBeTruthy()
      expect(COMBOS.some((c) => c.a.includes(e.id) || c.b.includes(e.id)), e.id).toBe(true)
    }
    expect(new Set(COMBOS.map((c) => c.name)).size).toBe(COMBOS.length)
    // chaque combo doit être possible sur au moins un niveau de piste
    for (const c of COMBOS) expect((['verte', 'bleue', 'rouge', 'noire'] as const).some((l) =>
      [c.a, c.b].every((side) => side.some((id) => ELEMENTS.find((e) => e.id === id)!.levels.includes(l)))), c.name).toBe(true)
  })
  it('un élément bloqué demande le bon niveau du parc', () => {
    const s = newGame()
    s.money = 1e5
    expect(sim.buyElement(s, 'lac', 0, 'bascule').ok).toBe(false)
    s.xp = LEVEL_XP[2]
    expect(sim.buyElement(s, 'lac', 0, 'bascule').ok).toBe(true)
    expect(sim.buyElement(s, 'lac', 1, 'northshore').ok).toBe(true)
    expect(sim.pisteCombos(s, 'lac').map((c) => c.name)).toContain('Équilibriste')
  })
})

describe('compétitions', () => {
  it('le tracé adapté au format paie mieux, et une course nocturne demande un éclairage', () => {
    const s = newGame()
    s.pistes.lac.slots = ['table', 'stepdown', 'hip', 'table']
    expect(courseFit(s, 'lac', 'slopestyle')).toBeGreaterThan(courseFit(s, 'lac', 'enduro') + 0.4)
    expect(raceAllowed(s, 'lac', 'nocturne')).toBeTruthy()
    s.pistes.lac.lit = true
    expect(raceAllowed(s, 'lac', 'nocturne')).toBeNull()
    expect(raceAllowed(s, 'myrtilles', 'descente')).toBeTruthy()
    expect(raceAllowed(s, 'myrtilles', 'xc')).toBeNull()
  })
  it('les spécialistes gagnent plus souvent, sans être imbattables', () => {
    const wins: Record<string, number> = {}
    for (let i = 0; i < 2000; i++) { const w = runRace('slopestyle')[0].name; wins[w] = (wins[w] ?? 0) + 1 }
    expect(wins['Kenji Mori']).toBeGreaterThan(300)
    expect(wins['Kenji Mori']).toBeLessThan(1500)
    expect(Object.keys(wins).length).toBeGreaterThan(3)
  })
  it('l’équipe du parc : seules les stars au bout de leur histoire courent, et leurs victoires comptent', () => {
    const s = newGame()
    s.xp = LEVEL_XP[6]
    s.money = 1e5
    expect(parkTeam(s)).toHaveLength(0)
    s.content.stories = Object.fromEntries(STARS.map((x) => [x.id, STORY_LENGTH]))
    const team = parkTeam(s)
    expect(team.map((x) => x.id).sort()).toEqual(Object.keys(TEAM).sort())
    // une équipe complète gagne souvent, jamais toujours
    for (const f of FORMATS) {
      let home = 0
      for (let i = 0; i < 400; i++) if (team.some((x) => x.name === runRace(f.id, Math.random, team)[0].name)) home++
      expect(home / 400, f.id).toBeGreaterThan(0.15)
      expect(home / 400, f.id).toBeLessThan(0.75)
    }
    expect(sim.organizeCompetition(s, 'lac', 0, 'descente').ok).toBe(true)
    const gems = s.gems
    const res = recordRace(s, [team[0], ...PROS], 1000)
    expect(res.team).toContain(TEAM[team[0].id].win)
    expect(s.gems).toBe(gems + 8)
    expect(s.content.counters['equipe-victoires']).toBe(1)
    closeSeason(s, 1)
    expect(s.gems).toBe(gems + 38)
    expect(recordRace(s, PROS, 1000).team).toBe('')
  })
  it('une saison complète : course, points, prime du coureur parrainé, titre', () => {
    const s = newGame()
    s.xp = LEVEL_XP[6]
    s.money = 1e5
    const order = runRace('descente')
    expect(sponsorPro(s, order[0].name).ok).toBe(true)
    expect(sponsorPro(s, order[1].name).ok).toBe(false)
    expect(sim.organizeCompetition(s, 'lac', 0, 'descente').ok).toBe(true)
    const before = s.money
    expect(recordRace(s, order, 1000)).toMatchObject({ place: 1, bonus: 300 })
    expect(s.money).toBe(before + 300)
    expect(standings(s)[0]).toEqual({ name: order[0].name, points: 25 })
    const gems = s.gems
    closeSeason(s, 1)
    expect(s.gems).toBe(gems + 30)
    expect(s.content.championship).toMatchObject({ points: {}, sponsored: null, palmares: [{ year: 1, name: order[0].name, sponsored: true }] })
  })
  it('une course se déroule du matin au podium dans la simulation', () => {
    const s = newGame()
    s.xp = LEVEL_XP[6]
    s.money = 1e5
    sim.organizeCompetition(s, 'lac', 0, 'enduro')
    s.competition!.day = s.totalDays
    s.time = 15.9 * 60
    for (let i = 0; i < 400 && !s.competition!.done; i++) sim.tick(s, 0.05)
    expect(s.content.championship.results).toHaveLength(1)
    expect(s.content.counters.races).toBe(1)
  })
})

describe('livre d’or et chroniques', () => {
  it('les avis parlent des décisions prises, jamais de celles que le parc n’a pas vécues', () => {
    const source = REVIEW_TEMPLATES.filter((x) => x.id.startsWith('d-'))
    const s = newGame()
    for (const x of source) expect(x.when(s), x.id).toBe(false)
    s.content.counters.decisions = 20
    for (const d of DILEMMAS) s.content.seen[d.id] = 1
    for (const x of source) expect(x.when(s), x.id).toBe(true)
  })
  it('trois avis chaque soir, liés à l’état du parc, sans répétition', () => {
    const s = newGame()
    expect(new Set(REVIEW_TEMPLATES.map((t) => t.id)).size).toBe(REVIEW_TEMPLATES.length)
    s.lastDay = { ...s.today, riders: 60 }
    const seen = new Set<string>()
    for (let i = 0; i < 30; i++) {
      s.totalDays++
      writeReviews(s)
      const day = s.content.guestbook.filter((r) => r.day === s.totalDays)
      expect(day.length).toBeGreaterThan(0)
      for (const r of day) { seen.add(r.id); expect(r.name).toBeTruthy(); expect(r.text).not.toContain('undefined') }
    }
    expect(seen).toContain('no-wc')
    expect(seen).not.toContain('camping')
    expect(s.content.guestbook.length).toBeLessThanOrEqual(12)
  })
  it('un avis qui revient a trois versions, et ce qui a été lu laisse la place au reste', () => {
    const again = { ...MORE_REVIEWS, ...REVIEWS_AGAIN }, flat = Object.values({ ...again, ...LOCAL_REVIEWS_AGAIN }).flat(), s = newGame()
    s.pistes.lac.slots = ['bosses', 'table', 'virage', 'bosses']
    expect(new Set(flat).size).toBe(flat.length)
    for (const t of flat) { expect(t.length, t).toBeLessThanOrEqual(130); expect(t).not.toMatch(/['"]/) }
    for (const id of Object.keys(again)) {
      const t = REVIEW_TEMPLATES.find((x) => x.id === id)!
      expect(t, id).toBeTruthy()
      const told = [0, 1, 2, 3].map((n) => reviewText(s, t, n))
      expect(new Set(told).size, id).toBe(3)
      expect(told.join(' '), id).not.toMatch(/undefined|[{}]/)
    }
    for (const t of REVIEW_TEMPLATES) expect(t.id === 'event' || t.id.startsWith('jour-') || !!again[t.id], t.id).toBe(true) // tout avis a ses trois versions
    expect(Object.keys(MORE_REVIEWS).filter((id) => REVIEWS_AGAIN[id])).toEqual([])
  })
  it('le livre d’or et la gazette parlent des bonnes pistes à tour de rôle', () => {
    const s = newGame(), open = ['myrtilles', 'lac'], dream = REVIEW_TEMPLATES.find((x) => x.id === 'dream')!
    for (const id of open) { s.pistes[id].open = true; s.pistes[id].cond = 100; s.pistes[id].slots = ['bosses', 'table', 'virage', 'bosses'] }
    expect(goodTrails(s).map((p) => p.id).sort()).toEqual([...open].sort())
    const told = new Set([0, 1, 2, 3].map((d) => { s.totalDays = d; return reviewText(s, dream, 0) }))
    expect(told.size).toBe(2)
    s.pistes.lac.slots = [null, null, null, null]
    expect(goodTrails(s).map((p) => p.id)).toEqual(['myrtilles'])
  })
  it('le public d’un jour de course parle du format couru, et l’écrit le soir', () => {
    expect(Object.keys(RACE_CROWD).sort()).toEqual(FORMATS.map((f) => f.id).sort())
    const flat = Object.values(RACE_CROWD).flatMap((x) => [...x.talk, x.review])
    expect(new Set(flat).size).toBe(flat.length)
    for (const x of flat) { expect(x.length, x).toBeLessThanOrEqual(130); expect(x).not.toMatch(/['"]/) }
    const s = newGame()
    for (const f of FORMATS) {
      s.competition = { pisteId: PISTES[0].id, day: s.totalDays, tier: 0, format: f.id }
      const heard = Array.from({ length: 30 }, (_, id) => dayTalk(s, { id })).flat()
      for (const x of RACE_CROWD[f.id].talk) expect(heard, x).toContain(x)
      expect(REVIEW_TEMPLATES.filter((t) => t.id.startsWith('jour-') && t.when(s)).map((t) => t.id)).toEqual(['jour-' + f.id])
      s.competition.day++
      expect(raceToday(s)).toBeNull()
    }
  })
  it('un événement a son avis, et deux événements voisins n’ont pas le même', () => {
    const s = newGame(), t = REVIEW_TEMPLATES.find((x) => x.id === 'event')!
    const told = EVENTS.slice(0, EVENT_REVIEWS.length).map((e) => { s.event = e.id; return reviewText(s, t, 0).replace(e.name, '') })
    expect(new Set(told).size).toBe(EVENT_REVIEWS.length)
  })
  it('les situations les plus courantes ont assez de phrases, toutes différentes et sans paysage', () => {
    const all = Object.values(MORE_CROWD).flat()
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) { expect(t.length, t).toBeLessThanOrEqual(100); expect(t).not.toMatch(/['"]|sapin|vache|neige|forêt|marmotte|cactus|plage|volcan/) }
    const s = newGame(), heard = new Set<string>()
    for (let id = 0; id < 300; id++) heard.add(thoughtsOf(s, { id, phase: 'queueLift', needs: [], sat: 80, kind: 'debutant' } as unknown as Parameters<typeof thoughtsOf>[1])[0])
    expect(heard.size).toBeGreaterThanOrEqual(18)
  })
  it('dans un parc plein, tout le monde ne dit pas la même phrase', () => {
    for (const other of [6, 9, 12, 15]) { // ces tailles tombaient en cadence avec les trois phrases d’avant
      const out = Array.from({ length: other }, (_, i) => `sujet ${i}`), heard = new Map<string, number>()
      for (let id = 0; id < 3000; id++) {
        const day = [...out.slice(1), 'monde']
        if (from(day, shuffled({ id }))[0] === 'monde') { const t = from(BUSY, { id })[0]; heard.set(t, (heard.get(t) ?? 0) + 1) }
      }
      const n = [...heard.values()], all = n.reduce((a, b) => a + b, 0)
      expect(heard.size, String(other)).toBe(BUSY.length)
      expect(Math.max(...n) / all, String(other)).toBeLessThan(0.3)
    }
  })
  it('chaque montagne a sa chronique complète, avec image', () => {
    for (const c of [...Object.values(CHRONICLES), ...Object.values(CHRONICLES_2), ...Object.values(CHRONICLES_3), ...Object.values(CHRONICLES_4), ...Object.values(CHRONICLES_5), ...Object.values(CHRONICLES_6)]) {
      expect(c.chapters).toHaveLength(CHRONICLE_LENGTH)
      expect(exists(c.img)).toBe(true)
      for (const ch of c.chapters) expect(ch.progress(newGame())[1]).toBeGreaterThan(0)
    }
  })
  it('les buts des trois derniers tomes sont tous atteignables dans un parc au maximum', () => {
    const slotsOf = { verte: ['tunnel', 'baleine', 'virage', 'gue', 'bosses'], bleue: ['northshore', 'hip', 'bascule', 'stepdown', 'table', 'passerelle'], rouge: ['northshore', 'spirale', 'wallride', 'drop', 'hip', 'stepdown'], noire: ['rampe', 'gap', 'drop', 'northshore', 'spirale', 'wallride'] }
    for (const c of [...Object.values(CHRONICLES_4), ...Object.values(CHRONICLES_5), ...Object.values(CHRONICLES_6)]) for (const ch of c.chapters) {
      // un aménagement varié, tout dans un seul style, ou le plus de combos possible
      const best = Math.max(...[null, 'flow', 'saut', 'technique', 'combos'].map((style) => {
        const s = newGame()
        for (const p of PISTES) {
          const st = s.pistes[p.id]
          st.open = true; st.lit = true; st.cond = 100
          const fits = ELEMENTS.filter((e) => e.levels.includes(p.level)).map((e) => e.id as string)
          const styled = fits.filter((x) => STYLE[x] === style)
          const list = styled.length ? styled : slotsOf[p.level].filter((x) => fits.includes(x))
          st.slots = st.slots.map((_, i) => list[i % list.length])
          if (style === 'combos') {
            const named = () => sim.pisteCombos(s, p.id).filter((c) => COMBOS.some((x) => x.name === c.name)).length
            st.slots = st.slots.map(() => null)
            st.slots.forEach((_, i) => {
              const scored = fits.map((x) => { st.slots[i] = x; return [named(), x] as const })
              st.slots[i] = scored.reduce((a, b) => (b[0] > a[0] ? b : a))[1]
            })
          }
          st.lv = st.lv.map(() => ELEMENT_MAX)
        }
        const lots = Object.values(s.lots).filter((l) => !l.building)
        ;(['snack', 'atelier', 'secours', 'ecole', 'parcenfants', 'resto', 'boutique', 'scene', 'camping'] as const).forEach((b, i) => {
          lots[i].building = b
          for (const u of BUILDINGS[b].upgrades) s.buildings[b].levels[u.id] = u.costs.length
        })
        Object.assign(s.content.counters, { races: 40, saluts: 60, 'tresor:pas2': sequel.riddles.length })
        for (const t of TRIPS) s.content.counters['voyage:vu-' + t.id] = 1
        for (const [k, list] of [['animal:', ANIMALS], ['surprise:', SURPRISES], ['excuse:', EXCUSES], ['nuit:', NIGHTS], ['farfelu:fait-', FEATS]] as const) for (const x of list) s.content.counters[k + x.id] = 1
        s.lastDay = { ...s.today, riders: 2000, satisfaction: 92 }
        return ch.progress(s)[0]
      }))
      const goal = ch.progress(newGame())[1]
      expect(best, `${ch.title} : ${best}/${goal}`).toBe(goal)
    }
  })
  it('terminer un chapitre avance l’histoire une seule fois', () => {
    const s = newGame()
    expect(finishChronicleChapter(s)).toBeNull()
    s.pistes.lac.slots = ['virage', 'bosses', 'table', 'virage']
    expect(finishChronicleChapter(s)!.title).toBe('On se présente')
    expect(chronicleStep(s)).toBe(1)
  })
  it('le deuxième tome s’ouvre après le premier, et chaque fin compte pour l’affluence', () => {
    const s = newGame()
    s.content.counters.chronique = CHRONICLE_LENGTH
    const again = deserialize(serialize(s))!
    expect(chronicleOf(again)).toBe(CHRONICLES_2.alpes)
    expect(chronicleStep(again)).toBe(0)
    expect(contentDemand(again)).toBeCloseTo(1.06)
    again.content.counters.chronique = CHRONICLE_LENGTH * 2
    expect(contentDemand(again)).toBeCloseTo(1.12)
    // une partie qui avait tout terminé reprend avec le troisième tome
    expect(chronicleOf(again)).toBe(CHRONICLES_3.alpes)
    again.content.counters.chronique = CHRONICLE_LENGTH * 3
    expect(contentDemand(again)).toBeCloseTo(1.18)
    expect(chronicleOf(again)).toBe(CHRONICLES_4.alpes)
    again.content.counters.chronique = CHRONICLE_LENGTH * 4
    expect(contentDemand(again)).toBeCloseTo(1.24)
    expect(chronicleOf(again)).toBe(CHRONICLES_5.alpes)
    again.content.counters.chronique = CHRONICLE_LENGTH * 5
    expect(contentDemand(again)).toBeCloseTo(1.3)
    expect(chronicleOf(again)).toBe(CHRONICLES_6.alpes)
    again.content.counters.chronique = CHRONICLE_LENGTH * 6
    expect(contentDemand(again)).toBeCloseTo(1.36)
    expect(chronicleReady(again)).toBe(false)
    expect(finishChronicleChapter(again)).toBeNull()
  })
})

describe('bâtiments et terrains', () => {
  it('chaque bâtiment a son image, et ceux qui encaissent ont un coffre et un gérant', () => {
    for (const b of Object.values(BUILDINGS)) {
      if (b.build) expect(exists(b.id), b.id).toBe(true)
      for (const u of b.upgrades) expect(u.values.length, `${b.id} ${u.id}`).toBe(u.costs.length + 1)
      if (b.perk?.sale) { expect(REVENUE_BUILDINGS).toContain(b.id); expect(b.managerCost).toBeGreaterThan(0); expect(sim.capOf(newGame(), b.id)).toBeGreaterThan(0) }
    }
    expect(new Set(LOTS.map((l) => l.id)).size).toBe(LOTS.length)
  })
  it('un terrain ajouté apparaît dans une ancienne sauvegarde', () => {
    const old = JSON.parse(serialize(newGame()))
    delete old.lots['l-x12']
    delete old.buildings.spa
    const s = deserialize(JSON.stringify(old))!
    expect(s.lots['l-x12']).toEqual({ owned: false, building: null, buildLeft: 0 })
    expect(s.buildings.spa.levels.bains).toBe(0)
  })
})

describe('saisons à thème', () => {
  it('pas de thème la première saison, puis un thème annoncé dont les effets comptent', () => {
    const s = newGame()
    expect(seasonTheme(s)).toBeNull()
    const before = sim.expectedRiders(s)
    s.year = 2
    expect(seasonTheme(s)?.id).toBe('familles')
    expect(sim.expectedRiders(s)).toBeGreaterThan(before)
    contentStartDay(s)
    expect(s.news.some((n) => n.title === 'L’année des familles')).toBe(true)
    // un nouveau parc continue la série
    s.year = 1
    s.prestige.count = 2
    expect(seasonTheme(s)?.id).toBe('shapers')
    for (const t of SEASON_THEMES) expect(exists('ico-' + t.img), t.img).toBe(true)
  })
})

describe('retour des stars', () => {
  it('une par star, seulement après son quatrième chapitre', () => {
    expect(STAR_DILEMMAS.map((d) => d.star).sort()).toEqual(STARS.map((x) => x.id).sort())
    const s = newGame()
    s.totalDays = 40
    for (const d of STAR_DILEMMAS) {
      s.content.stories[d.star!] = 3
      expect(eligible(s, d), d.id).toBe(false)
      s.content.stories[d.star!] = 4
      expect(eligible(s, d), d.id).toBe(true)
    }
  })
})

describe('histoires des saisons à thème', () => {
  it('une par thème, seulement cette saison-là', () => {
    expect(THEME_DILEMMAS.map((d) => d.theme).sort()).toEqual(SEASON_THEMES.map((t) => t.id).sort())
    const s = newGame()
    s.totalDays = 40
    expect(THEME_DILEMMAS.filter((d) => eligible(s, d))).toEqual([])
    SEASON_THEMES.forEach((t, i) => {
      s.year = i + 2
      expect(THEME_DILEMMAS.filter((d) => eligible(s, d)).map((d) => d.theme)).toEqual([t.id])
    })
  })
})

describe('album', () => {
  it('donne un indice utile pour chaque histoire à vivre', () => {
    const hint = (page: string, key: string) => ALBUM.find((p) => p.id === page)!.items.find((i) => i.key === key)!.hint
    expect(hint('saga', 'ancien-parc')).toBe('Après un nouveau parc')
    expect(hint('saga', 'ambre4')).toBe('Après 5 nouveaux parcs')
    expect(hint('histoires', 'tyro-mamie')).toMatch(/^Avec : /)
    for (const p of ALBUM) for (const i of p.items) expect(i.hint, i.key).toBeTruthy()
  })
  it('pages valides, découvertes gardées et récompense prise une seule fois', () => {
    for (const p of ALBUM) {
      expect(p.items.length, p.id).toBeGreaterThan(3)
      expect(new Set(p.items.map((i) => i.key)).size, p.id).toBe(p.items.length)
      for (const i of p.items) if (!i.img.startsWith('b:')) expect(exists(i.img), i.img).toBe(true)
    }
    const s = newGame()
    const page = ALBUM.find((p) => p.id === 'elements')!
    expect(claimAlbum(s, page.id)).toBe(0)
    const slots = s.pistes[PISTES[0].id].slots
    for (const i of page.items) { slots[0] = i.key.slice(3); noteAlbum(s) }
    slots[0] = null
    noteAlbum(s)
    expect(pageCount(s, page)).toBe(page.items.length)
    const gems = s.gems
    for (let k = 0; k < 6; k++) claimAlbum(s, page.id)
    expect(s.gems).toBe(gems + 70)
    const again = deserialize(serialize(s))!
    expect(pageCount(again, page)).toBe(page.items.length)
    expect(albumReady(again, page)).toBe(false)
  })
})

describe('records des pistes', () => {
  it('donne un chrono crédible, meilleur sur une piste mieux adaptée', () => {
    const s = newGame()
    const p = PISTES.find((x) => x.level === 'bleue')!.id
    const mark = (f: string) => winningMark(s, p, f, PROS[0], 0, () => 0.5)
    const bare = mark('descente')
    const note = mark('slopestyle')
    expect(bare).toBeGreaterThan(150)
    expect(bare).toBeLessThan(300)
    s.pistes[p].slots = s.pistes[p].slots.map(() => 'table')
    expect(mark('descente')).toBeLessThan(bare)
    expect(mark('slopestyle')).toBeGreaterThan(note)
    for (const f of FORMATS) expect(Number.isFinite(mark(f.id)), f.id).toBe(true)
    expect(markLabel('descente', 159.96)).toBe('2 min 40,0 s')
    expect(markLabel('descente', 125.3)).toBe('2 min 05,3 s')
  })
  it('garde la meilleure marque, récompense un record battu et survit à la sauvegarde', () => {
    const s = newGame()
    const p = PISTES[1].id
    const gems = s.gems
    expect(noteRecord(s, p, 'descente', PROS[0], 200)).toMatch('première référence')
    expect(noteRecord(s, p, 'descente', PROS[1], 201)).toMatch('record : 3 min 20,0 s')
    expect(s.gems).toBe(gems)
    expect(noteRecord(s, p, 'descente', PROS[1], 199)).toMatch('Record battu')
    expect(s.gems).toBe(gems + 3)
    noteRecord(s, p, 'slopestyle', PROS[0], 80)
    expect(noteRecord(s, p, 'slopestyle', PROS[1], 85)).toMatch('Record battu')
    s.content.records['xc:' + p] = { value: NaN, name: 'abîmé', year: 1 }
    const again = deserialize(serialize(s))!
    expect(recordBoard(again)[0].marks.map((m) => m.value)).toEqual([199, 85])
  })
})

describe('livre du parc', () => {
  it('raconte seulement la période écoulée, retient une histoire et survit à la sauvegarde', () => {
    const s = newGame()
    s.totalDays = 29 // le matin de la saison 2
    s.stats.riders = 900
    s.stats.revenue = 50000.4
    s.content.counters.decisions = 3
    addJournal(s, 'Une histoire', 'texte', 'histoires/chien')
    addJournal(s, 'Un résultat', 'texte', 'ico-star')
    const first = writePage(s)!
    expect(first).toMatchObject({ title: 'Là où tout a commencé', days: 28, riders: 900, revenue: 50000, park: 1, img: 'histoires/chien' })
    expect(first.text).toContain('3 décisions')
    expect(writePage(s)).toBeNull()
    s.totalDays = 41
    s.stats.riders = 1900
    const next = writePage(s, true)!
    expect(next).toMatchObject({ days: 12, riders: 1000, title: 'Le jour où tu as transmis les clés' })
    expect(next.text).not.toContain('Une histoire')
    s.content.yearbook.push({ title: 'abîmée' } as never)
    expect(deserialize(serialize(s))!.content.yearbook).toEqual([next, first])
  })
})

describe('formats et récits de course', () => {
  it('formats uniques, qualités équilibrées et note entre 0 et 1', () => {
    expect(new Set(FORMATS.map((f) => f.id)).size).toBe(FORMATS.length)
    expect(new Set(PROS.map((p) => p.name)).size).toBe(PROS.length)
    const s = newGame()
    for (const f of FORMATS) {
      expect(Object.values(f.weights).reduce((a, b) => a + b, 0), f.id).toBeCloseTo(1)
      for (const p of PISTES) {
        const fit = courseFit(s, p.id, f.id)
        expect(fit, `${f.id} ${p.id}`).toBeGreaterThanOrEqual(0)
        expect(fit).toBeLessThanOrEqual(1)
      }
    }
  })
  it('le récit cite les trois premiers', () => {
    for (const f of FORMATS) for (let i = 0; i < 40; i++) {
      const order = runRace(f.id)
      const text = raceStory(f.id, order)
      for (const p of order.slice(0, 3)) expect(text).toContain(p.name)
      expect(text).not.toContain('undefined')
    }
  })
  it('six formats se gagnent en organisant des courses, et chacun aime son tracé', () => {
    const s = newGame()
    const id = PISTES.find((p) => p.level === 'bleue')!.id
    s.pistes[id].open = true
    expect(FORMATS.filter((f) => formatOpen(s, f))).toHaveLength(8)
    expect(raceAllowed(s, id, 'gadoue')).toMatch('15 courses')
    let news = 0
    for (let n = 1; n <= 29; n++) { s.content.counters.races = n; s.news = []; announceFormat(s); news += s.news.length; for (const x of s.news) expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true) }
    expect(news).toBe(6)
    expect(nextFormat(s)).toBeNull()
    expect(raceAllowed(s, id, 'gadoue')).toBeNull()
    const n = s.pistes[id].slots.length
    const fit = (list: string[], f: string) => { s.pistes[id].slots = list.slice(0, n) as never; return courseFit(s, id, f) }
    const jumps = Array(n).fill('table')
    expect(fit(['table', 'table', 'virage', 'virage'], 'duo')).toBeGreaterThan(fit(jumps, 'duo') + 0.2)
    expect(fit(['virage', 'racines', 'baleine', 'passerelle'], 'epoque')).toBeGreaterThan(fit(jumps, 'epoque') + 0.4)
    expect(fit(['virage', 'racines', 'table', 'table'], 'eliminatoire')).toBeGreaterThan(fit(jumps, 'eliminatoire') + 0.2)
    expect(fit(['table', 'racines', 'virage', 'table'], 'chaudfroid')).toBeGreaterThan(fit(jumps, 'chaudfroid') + 0.4)
    expect(fit(jumps, 'refrain')).toBeGreaterThan(fit(['table', 'racines', 'virage', 'baleine'], 'refrain') + 0.3)
    s.pistes[id].cond = 20
    expect(courseFit(s, id, 'gadoue')).toBeCloseTo(0.8)
    for (const f of FORMATS) expect(SCENES[f.id]).toHaveLength(3)
  })
  it('les nouveaux formats récompensent le bon tracé', () => {
    const s = newGame()
    const id = PISTES[0].id
    const n = s.pistes[id].slots.length
    s.pistes[id].slots = Array(n).fill('table')
    const same = courseFit(s, id, 'relais')
    s.pistes[id].slots = ['table', 'virage', 'racines', 'baleine', 'passerelle', 'hip', 'pierrier', 'bosses'].slice(0, n)
    expect(courseFit(s, id, 'relais')).toBeGreaterThan(same)
    s.pistes[id].cond = 100
    const clean = courseFit(s, id, 'classique')
    s.pistes[id].cond = 20
    expect(courseFit(s, id, 'classique')).toBeLessThan(clean)
  })
})

describe('décisions des jours de course', () => {
  it('passent en premier le jour de la course, et jamais les autres jours', () => {
    const picks = (race: boolean) => Array.from({ length: 200 }, () => {
      const s = newGame()
      s.xp = LEVEL_XP[8]
      s.totalDays = 20
      if (race) s.competition = { pisteId: 'lac', day: 20, tier: 0, format: 'descente' }
      planDilemma(s)
      return s.content.dilemmaNext
    }).filter((x): x is string => !!x).map((id) => dilemmaById(id)!)
    const race = picks(true)
    expect(race.length).toBeGreaterThan(50)
    expect(race.every((d) => d.priority)).toBe(true)
    expect(picks(false).some((d) => d.priority)).toBe(false)
  })
})

describe('saga des parcs', () => {
  it('ne commence qu’après un premier parc transmis, et se vit dans l’ordre', () => {
    const s = newGame()
    s.xp = 1e9
    s.totalDays = 100
    const open = () => LEGACY_DILEMMAS.filter((d) => eligible(s, d)).map((d) => d.id)
    s.prestige.count = 0
    expect(open()).toEqual([])
    s.prestige.count = 20
    expect(open()).not.toContain('ambre2')
    for (const [before, next] of [['apprentie', 'ambre2'], ['ambre2', 'ambre3'], ['ambre3', 'ambre4']]) {
      s.content.seen[before] = 1
      expect(open()).toContain(next)
    }
    s.content.seen['ancien-parc'] = s.content.seen.stagiaire = 1
    // ambre2 et ambre3, déjà vécues, ne reviennent pas
    expect(open().length).toBe(LEGACY_DILEMMAS.filter((d) => !d.followUp).length - 2)
  })
})

describe('souvenirs', () => {
  it('chaque souvenir a son image, et aucun choix ne le fait manquer', () => {
    const outs = (id: string) => dilemmaById(id)!.choices.flatMap((c) => (c.risk ? [c.out, c.risk.out] : [c.out]))
    for (const x of SOUVENIRS) {
      expect(exists('souvenirs/' + x.img), x.img).toBe(true)
      if (x.from.startsWith('tresor-')) { expect(HUNTS[x.world![0]].prize).toBe(x.img); continue }
      let d = dilemmaById(x.from)!
      expect(d, x.from).toBeTruthy()
      while (d.followUp && !d.deed) {
        const id = d.id
        const src = DILEMMAS.find((y) => outs(y.id).some((o) => o.then?.[0] === id))!
        // une histoire refusée doit au moins pouvoir se représenter
        expect(!src.once || outs(src.id).every((o) => o.then?.[0] === id), `${src.id} mène toujours à ${id}`).toBe(true)
        d = src
      }
    }
  })
  it('chaque grande histoire laisse un objet dans la vitrine, et un seul', () => {
    for (const [first, ends] of Object.entries(ENDS_OF)) expect(SOUVENIRS.filter((x) => x.from === newsId(first) || ends.includes(x.from)).length, first).toBe(1)
  })
  it('se gagne une seule fois, après la réponse, et attire du monde', () => {
    const s = newGame()
    s.content.dilemma = 'classe-verte'
    s.content.seen['classe-verte'] = 1
    expect(contentDemand(s)).toBe(1)
    expect(resolveDilemma(s, 1)?.souvenir?.img).toBe('dessin')
    expect(contentDemand(s)).toBeCloseTo(1.01)
    s.content.dilemma = 'classe-verte'
    expect(resolveDilemma(s, 1)?.souvenir).toBeUndefined()
    expect(contentDemand(s)).toBeCloseTo(1.01)
  })
})

describe('rythme des décisions', () => {
  it('une décision tous les deux ou trois jours, jamais deux jours de suite sans suite prévue, et du neuf d’abord', () => {
    let total = 0
    for (let game = 0; game < 20; game++) {
      const s = newGame()
      s.xp = LEVEL_XP[8]
      const ids: string[] = []
      let last = -9
      for (s.totalDays = 1; s.totalDays <= 40; s.totalDays++) {
        planDilemma(s)
        const id = s.content.dilemmaNext
        if (!id) continue
        if (!dilemmaById(id)!.followUp) expect(s.totalDays - last).toBeGreaterThan(1)
        last = s.totalDays
        s.time = s.content.dilemmaAt
        tickDilemma(s)
        ids.push(id)
        s.content.dilemma = null
      }
      expect(new Set(ids).size).toBe(ids.length)
      total += ids.length
    }
    expect(total / 20).toBeGreaterThan(13)
    expect(total / 20).toBeLessThan(20)
  })
})

describe('objectifs et défis du jour', () => {
  it('objectifs uniques, calculables dès une partie neuve', () => {
    const s = newGame()
    expect(new Set(OBJECTIVES.map((o) => o.id)).size).toBe(OBJECTIVES.length)
    for (const o of OBJECTIVES) {
      const [a, b] = o.progress(s)
      expect(Number.isFinite(a) && b > 0, o.id).toBe(true)
      expect(a, o.id).toBeLessThanOrEqual(b)
    }
  })
  it('le défi « travaux » compte seulement ce qui est fait dans la journée', () => {
    const s = newGame()
    s.totalDays = 10
    s.pistes.lac.slots[0] = 'virage'
    const d = DAILIES.find((x) => x.id === 'travaux')!
    s.daily = { id: 'travaux', target: 1, claimed: false, done: false, day: 10, from: d.from!(s) }
    checkDaily(s)
    expect(s.daily.done).toBe(false)
    s.pistes.lac.slots[1] = 'bosses'
    checkDaily(s)
    expect(s.daily.done).toBe(true)
    expect(deserialize(serialize(s))!.daily).toEqual(s.daily)
  })
  it('les défis de circonstance ne sont tirés que les bons jours', () => {
    const s = newGame()
    s.totalDays = 10
    s.weather = 'soleil'
    const possible = () => DAILIES.filter((d) => !d.when || d.when(s)).map((d) => d.id)
    for (const id of ['accueil', 'reserver', 'histoire', 'averse']) expect(possible()).not.toContain(id)
    s.weather = 'pluie'
    s.history = [1, 2, 3].map((day) => ({ day, revenue: 1000, riders: 100, sat: 70 }))
    s.content.dilemmaNext = 'chien2'
    s.bookings.accepted = [{ id: 1, type: 'club', size: 10, price: 10, minSat: 60, day: 10, left: 0, seen: 0, satSum: 0 }]
    s.bookings.offers = [{ id: 2, type: 'club', size: 10, price: 10, minSat: 60, day: 11, left: 0, seen: 0, satSum: 0 }]
    for (const id of ['accueil', 'reserver', 'histoire', 'averse']) expect(possible()).toContain(id)
    for (const d of DAILIES) expect(d.title(d.target(s)) + d.value(s), d.id).not.toMatch(/undefined|NaN/)
  })
  it('le défi « lève-tôt » se gagne le matin, et reste gagné l’après-midi', () => {
    const s = newGame()
    s.today.riders = 50
    s.daily = { id: 'matin', target: 40, claimed: false, done: false, day: 1 }
    s.time = 13 * 60
    checkDaily(s)
    expect(s.daily.done).toBe(false)
    s.time = 11 * 60
    checkDaily(s)
    expect(s.daily.done).toBe(true)
  })
  it('le défi « coffres » se perd dès qu’un coffre déborde, et se gagne le soir', () => {
    const s = newGame()
    s.daily = { id: 'coffres', target: 1, claimed: false, done: false, day: 1 }
    checkDaily(s)
    expect(s.daily.done).toBe(false)
    s.today.lost = 5
    checkDaily(s, true)
    expect(s.daily.done).toBe(false)
    s.today.lost = 0
    checkDaily(s, true)
    expect(s.daily.done).toBe(true)
  })
  it('le défi « sourires » se juge seulement le soir', () => {
    const s = newGame()
    s.today.visits = 10
    s.today.satisfaction = 850
    s.daily = { id: 'sourires', target: 80, claimed: false, done: false, day: 1 }
    checkDaily(s)
    expect(s.daily.done).toBe(false)
    checkDaily(s, true)
    expect(s.daily.done).toBe(true)
  })
})

describe('avis des stars et visiteurs mémorables', () => {
  it('chaque star a sa voix, et l’avis suit l’état du parc', () => {
    expect(Object.keys(VOICES).sort()).toEqual(STARS.map((x) => x.id).sort())
    const s = newGame()
    for (const { id } of STARS) for (let i = 0; i < 20; i++) {
      s.pistes.lac.slots = [null, null, null, null]
      s.pistes.lac.cond = 100
      expect(starReview(s, id)).toMatchObject({ good: false })
      s.pistes.lac.slots = ['bosses', 'table', 'virage', 'bosses']
      const r = starReview(s, id)
      expect(r.good).toBe(true)
      expect(r.text).not.toContain('undefined')
      s.pistes.lac.cond = 20
      expect(starReview(s, id).good).toBe(false)
    }
  })
  it('une piste réparée à temps fait changer une star d’avis, une seule fois', () => {
    expect(Object.keys(SECOND_LOOKS).sort()).toEqual(STARS.map((x) => x.id).sort())
    const all = Object.values(SECOND_LOOKS).flat()
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) { expect(t.length, t).toBeLessThanOrEqual(130); expect(t).not.toMatch(/['"%]|(de|à|que) \{p\}/) }
    const s = newGame()
    s.totalDays = 10; s.reputation = 50; s.pistes.lac.cond = 20
    expect(openLook(s, 'star1', 'lac')).toContain(PISTES.find((p) => p.id === 'lac')!.name)
    tickLooks(s)
    expect([s.reputation, s.news.length]).toEqual([50, 0])
    s.totalDays = 12; s.pistes.lac.cond = 100
    tickLooks(s); tickLooks(s)
    expect([s.reputation, s.news.length]).toEqual([53, 1])
    expect(s.news[0].title).toBe('Léa Morin change d’avis')
    // trop tard : on n'en parle plus
    s.pistes.lac.cond = 20; openLook(s, 'star2', 'lac')
    s.totalDays = 16; tickLooks(s)
    s.pistes.lac.cond = 100; tickLooks(s)
    expect(s.news.length).toBe(1)
  })
  it('une star juge les pistes comme elle les a trouvées, et une réparation faite après son avis suffit', () => {
    const s = newGame()
    s.totalDays = 10; starLooks(s) // tout est en état à son arrivée
    s.pistes.lac.cond = 20 // une journée de foule plus tard
    expect(starReview(s, 'star1').worn).toBeUndefined()
    s.totalDays = 11; starLooks(s)
    expect(starReview(s, 'star1').worn).toBe('lac')
    s.pistes.lac.cond = 100 // réparée pendant sa visite
    expect(starReview(s, 'star1').worn).toBeUndefined()
    // une réparation d'avant l'avis ne compte pas, une réparation d'après compte même si la piste s'use de nouveau
    s.pistes.lac.cond = 20; s.reputation = 50
    noteRepair(s, 'lac'); openLook(s, 'star1', 'lac'); s.totalDays = 12; tickLooks(s)
    expect(s.reputation).toBe(50)
    noteRepair(s, 'lac'); s.totalDays = 13; tickLooks(s); tickLooks(s)
    expect([s.reputation, s.news.length]).toEqual([53, 1])
  })
  it('une piste réparée le matin compte comme soignée, même usée le soir', () => {
    const s = newGame()
    s.totalDays = 10; s.pistes.lac.cond = 20
    expect([tended(s, 'lac', 60), caredFor(s, 'lac', 1)]).toEqual([false, false])
    noteCare(s, 'lac')
    expect([tended(s, 'lac', 60), caredFor(s, 'myrtilles')]).toEqual([true, false])
    s.totalDays = 11
    expect([tended(s, 'lac', 60), caredFor(s, 'lac', 1)]).toEqual([false, true])
    s.pistes.lac.cond = 90
    expect(tended(s, 'lac', 60)).toBe(true)
  })
  it('la série du râteau avance chaque soir soigné et ne retombe jamais sous un palier passé', () => {
    const all = Object.values(RAKE_TALES).flatMap((w) => [...w.steps, ...w.again])
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(150)
    for (const w of ['canyon', 'ile'] as const) for (const t of [...RAKE_TALES[w].steps, ...RAKE_TALES[w].again]) expect(t).not.toMatch(/sapin|vache|neige|forêt|vallée|marmotte|mélèze/)
    const s = newGame()
    s.today.riders = 10
    const night = (fine: boolean) => { s.totalDays++; for (const p of PISTES) s.pistes[p.id].cond = fine ? 90 : 30; countRake(s) }
    const gems = s.gems
    night(true); night(true)
    expect([rakeDays(s), s.gems - gems, rakeView(s).goal]).toEqual([2, 0, 3])
    night(true)
    expect([rakeDays(s), s.gems - gems, s.news.length]).toEqual([3, 3, 1])
    night(true); night(false)
    expect(rakeDays(s)).toBe(3)
    for (let i = 0; i < 25; i++) night(true)
    expect([rakeDays(s), s.gems - gems, s.news.length]).toEqual([28, 34, RAKE_STEPS.length])
    for (let i = 0; i < 28; i++) night(true)
    expect([rakeDays(s), s.gems - gems]).toEqual([56, 39])
    // une piste réparée dans la journée suffit, même usée le soir
    s.pistes.lac.open = true
    for (const p of PISTES) { s.pistes[p.id].cond = 30; noteCare(s, p.id) }
    expect(rakeView(s).left).toEqual([])
  })
  it('un pari perdu se fait pardonner par une belle journée, sans jamais rapporter plus que la perte', () => {
    const costly = DILEMMAS.filter((d) => d.choices.some((c) => (c.risk?.out.rep ?? 0) < 0)).map((d) => d.id)
    expect(Object.keys(PARDONS).sort()).toEqual(costly.sort())
    for (const t of Object.values(PARDONS)) { expect(t.length, t).toBeLessThanOrEqual(150); expect(t).not.toMatch(/['"%]|sapin|vache|neige|forêt|vallée|marmotte/) }
    const lose = () => {
      const s = newGame()
      s.totalDays = 10; s.reputation = 50; s.money = 1e6; s.content.dilemma = 'foudre'
      const i = DILEMMAS.find((d) => d.id === 'foudre')!.choices.findIndex((c) => c.risk)
      const done = resolveDilemma(s, i, 0)!
      expect(done.pardon).toContain('80 %')
      return s
    }
    const day = (s: ReturnType<typeof newGame>, sat: number) => { s.totalDays++; s.history.push({ day: s.totalDays - 1, revenue: 1, riders: 1, sat }); tickPardons(s) }
    const s = lose(), low = s.reputation
    expect(low).toBeLessThan(50)
    day(s, 95) // le jour même ne compte pas
    expect(s.reputation).toBe(low)
    day(s, 85); day(s, 95)
    expect([s.reputation, s.news.length, s.news[0].title]).toEqual([50, 1, 'Sans rancune'])
    const late = lose()
    for (const sat of [90, 60, 60, 95, 95]) day(late, sat)
    expect([late.reputation, late.news.length]).toEqual([low, 0])
    // un pari gagné ne demande rien
    const won = newGame()
    won.money = 1e6; won.content.dilemma = 'foudre'
    expect(resolveDilemma(won, DILEMMAS.find((d) => d.id === 'foudre')!.choices.findIndex((c) => c.risk), 0.99)!.pardon).toBeUndefined()
  })
  it('une star ne redit jamais sa phrase de la visite d’avant', () => {
    expect(Object.keys(MORE_VOICES).sort()).toEqual(Object.keys(VOICES).sort())
    const s = newGame()
    s.pistes.lac.cond = 20
    for (const { id } of STARS) for (let i = 0, last = ''; i < 12; i++) {
      const { text } = starReview(s, id)
      expect(text).not.toBe(last)
      expect(text).not.toContain('{p}')
      s.stars[id] = { visits: i + 1, review: last = text, day: i }
    }
  })
  it('une star qui revient parle d’une autre piste et d’un autre enchaînement', () => {
    expect(Object.keys(STAR_COMBOS).sort()).toEqual(Object.keys(VOICES).sort())
    for (const t of Object.values(STAR_COMBOS).flat()) {
      expect(t, t).toContain('{p}')
      expect(t, t).toContain('“{c}”')
      expect(t, t).not.toMatch(/'|(de|à|que) \{p\}/)
      expect(t.length, t).toBeLessThanOrEqual(130)
    }
    const s = newGame()
    for (const id of ['myrtilles', 'lac']) { s.pistes[id].open = true; s.pistes[id].cond = 100; s.pistes[id].slots = ['bosses', 'table', 'virage', 'bosses'] }
    const names = PISTES.filter((p) => s.pistes[p.id].open).map((p) => p.name), told = new Set<string>()
    for (let i = 0; i < 12; i++) {
      s.stars.star3 = { visits: i }
      const { text } = starReview(s, 'star3', () => 0)
      for (const n of names) if (text.includes(n)) told.add(n)
    }
    expect(told.size).toBe(names.length)
  })
  it('les stars se partagent les pistes, et chacune fait le tour de ses phrases', () => {
    const s = newGame(), open = ['myrtilles', 'lac'], told: Record<string, number> = {}, said: string[] = []
    for (const id of open) { s.pistes[id].open = true; s.pistes[id].cond = 100; s.pistes[id].slots = ['bosses', 'table', 'virage', 'bosses'] }
    for (let i = 0; i < 24; i++) {
      const id = STARS[i % STARS.length].id, { text } = starReview(s, id, () => 1)
      for (const p of PISTES) if (text.includes(p.name)) told[p.id] = (told[p.id] ?? 0) + 1
      said.push(text)
      s.stars[id] = { visits: Math.floor(i / STARS.length) + 1, review: text, day: i }
    }
    for (const id of open) expect(told[id], id).toBeGreaterThan(24 / open.length / 2)
    expect(new Set(said).size).toBe(said.length)
  })
  it('un cap de visiteurs est fêté une seule fois, sans rattrapage en rafale', () => {
    const s = newGame()
    s.stats.riders = 12000
    s.news = []
    const gems = s.gems
    checkMilestones(s)
    checkMilestones(s)
    expect(s.news.map((n) => n.title)).toEqual(['10 000 visiteurs'])
    expect(s.gems).toBe(gems + MILESTONES[3].gems)
    MILESTONES.forEach((m, i) => expect(exists(milestoneImg(i)), m.title).toBe(true))
  })
  it('chaque montagne a ses visiteurs mémorables et ses plaques, sans rien reprendre aux autres', () => {
    const worlds = ['alpes', 'canyon', 'ile'] as const
    for (const w of worlds) {
      expect(MILESTONES_OF[w].map((m) => [m.riders, m.gems])).toEqual(MILESTONES.map((m) => [m.riders, m.gems]))
      MILESTONES_OF[w].forEach((m, i) => { expect(exists(milestoneImg(i, w)), `${w} ${i}`).toBe(true); expect(m.text.length, m.text).toBeLessThanOrEqual(150) })
      expect(PLAQUES_OF[w].length).toBe(PLAQUE_AT.length)
      for (const l of PLAQUES_OF[w]) expect(l.length).toBe(w === 'alpes' ? 5 : 3)
    }
    const all = worlds.flatMap((w) => [...MILESTONES_OF[w].map((m) => m.text), ...PLAQUES_OF[w].flat()])
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t).not.toMatch(/['"]/)
    for (const t of worlds.flatMap((w) => PLAQUES_OF[w].flat())) expect(t.length, t).toBeLessThanOrEqual(125)
  })
})

describe('relire la chronique', () => {
  it('ne montre que les chapitres terminés, tome par tome', () => {
    const s = newGame()
    expect(finishedTomes(s)).toEqual([])
    s.content.counters.chronique = CHRONICLE_LENGTH + 2
    expect(finishedTomes(s).map((x) => [x.chapters.length, x.over])).toEqual([[CHRONICLE_LENGTH, true], [2, false]])
  })
})

describe('courrier des groupes', () => {
  it('chaque groupe a ses lettres et son image, et les groupes locaux restent sur leur montagne', () => {
    expect(Object.keys(LETTERS).sort()).toEqual(GROUPS.map((g) => g.id).sort())
    for (const [id, m] of Object.entries(LETTERS)) {
      expect(exists(m.img), id).toBe(true)
      expect(new Set([...m.good, m.bad]).size, id).toBe(4)
    }
    expect(mailbox(newGame()).filter((x) => x.group.world).map((x) => x.group.id)).toEqual(['guides'])
  })
  it('un groupe déçu dit son premier reproche, et chaque groupe sait se réconcilier', () => {
    expect(Object.keys(MADE_UP).sort()).toEqual(Object.keys(LETTERS).sort())
    for (const t of Object.values(MADE_UP)) { expect(t.length, t).toBeLessThanOrEqual(115); expect(t).not.toMatch(/['"%]/) }
    expect(groupWoe({ meteo: 3, 'file:caisse': 12 })).toBe(` Premier reproche : trop d’attente, ${BUILDINGS.caisse.name}. Ajoute des guichets ou vends en ligne (Gestion, Flux).`)
    expect([groupWoe(undefined), groupWoe({}), groupWoe({ inconnu: 4 }), groupWoe({ prix: null as unknown as number })]).toEqual(['', '', '', ''])
  })
  it('un groupe devient fidèle une seule fois, et une visite ratée ne compte pas', () => {
    const s = newGame()
    const gems = s.gems
    expect(groupLetter(s, 'club', false)).toContain(LETTERS.club.bad)
    expect(happyVisits(s, 'club')).toBe(0)
    // après une déception, le premier mot est celui de la réconciliation
    const rep = s.reputation = 50
    for (let i = 0; i < LOYAL_VISITS; i++) expect(groupLetter(s, 'club', true)).toContain(i ? LETTERS.club.good[i] : MADE_UP.club)
    expect(s.reputation).toBe(rep + MADE_UP_REP)
    expect(groupLetter(s, 'club', true)).toContain(LOYAL_WORDS.club.back[0])
    expect(s.gems).toBe(gems + LOYAL_GEMS)
    expect(s.content.journal.filter((j) => j.title.startsWith('Groupe fidèle'))).toHaveLength(1)
    expect(loyalGroups(s)).toBe(1)
    expect(happyVisits(deserialize(serialize(s))!, 'club')).toBe(LOYAL_VISITS + 1)
    expect(mailbox(s).find((x) => x.group.id === 'club')!.read).toHaveLength(LOYAL_VISITS)
  })
  it('chaque groupe devenu fidèle revient avec sa proposition, trois jours plus tard', () => {
    expect(GROUP_DILEMMAS.map((d) => [d.group, d.world?.[0]])).toEqual(GROUPS.map((g) => [g.id, g.world]))
    const s = newGame()
    s.totalDays = 30
    for (let i = 0; i < LOYAL_VISITS + 2; i++) groupLetter(s, 'aines', true)
    expect(s.content.followUps).toEqual([{ id: 'fidele-aines', day: 33 }])
    s.totalDays = 33
    planDilemma(s)
    expect(s.content.dilemmaNext).toBe('fidele-aines')
  })
})

describe('gazette', () => {
  const played = () => {
    const s = newGame()
    s.day = 8
    s.totalDays = 8
    s.history = Array.from({ length: 7 }, (_, i) => ({ day: i + 1, revenue: 1000, riders: 100, sat: 70 }))
    return s
  }
  it('images présentes, textes uniques, et toujours de quoi faire une une', () => {
    for (const a of ANGLES) expect(exists(a.img), a.id).toBe(true)
    for (const l of [ADS, SAGA, TIPS]) expect(new Set(l).size).toBe(l.length)
    expect(ANGLES.filter((a) => a.weight === 1 && a.when(newGame(), {} as never)).length).toBeGreaterThanOrEqual(4)
  })
  it('une édition par semaine, sans répéter la une ni les annonces, et gardée dans la sauvegarde', () => {
    const s = played()
    const seen: string[] = []
    for (let w = 0; w < 12; w++) {
      const g = writeGazette(s)!
      expect(g.no).toBe(w + 1)
      expect(Object.values(g).join(' ')).not.toMatch(/undefined|NaN/)
      expect(seen.slice(-3)).not.toContain(g.title)
      seen.push(g.title)
      s.day++
      expect(writeGazette(s)).toBeNull()
      s.day = [8, 15, 22, 1][(w + 1) % 4]
      s.totalDays += 7
    }
    expect(new Set(s.content.gazette.map((g) => g.ad)).size).toBe(12)
    expect(deserialize(serialize(s))!.content.gazette).toEqual(s.content.gazette)
  })
  it('le journal raconte comme un journal, sans « je » ni « tu »', () => {
    expect(['On voit ton maillot partout.', 'Viens les entendre, moi je n’en peux plus.', 'J’ai tout vu.', 'Je t’attends.'].filter(toldByPaper)).toEqual([])
    const fine = ['Félix a dit : « Je creuse. » Puis il a creusé.', 'La mairie attend le maître et ses testaments.']
    expect(fine.filter(toldByPaper)).toEqual(fine)
    const s = played()
    s.content.journal = [{ day: 8, year: 1, title: 'Le maillot', text: 'On voit ton maillot.', img: 'histoires/chien' }, { day: 7, year: 1, title: 'Le banc', text: 'Il est revenu.', img: 'histoires/chien' }]
    expect(writeGazette(s)!.story).toBe('Le banc. Il est revenu.')
    // la suite d'une décision rappelle d'abord de quoi il s'agissait
    const d = DILEMMAS.find((q) => toldByPaper(q.text) && q.text.length < 200 && q.choices[0].text.length < 150 && toldByPaper(q.choices[0].text) && !q.title.includes('{'))!
    s.content.journal = [{ day: 8, year: 1, title: d.title, text: d.choices[0].text, img: 'histoires/chien' }]
    expect(weekStory(s, 0)).toContain(`${d.text} ${d.choices[0].text}`)
    expect(weekStory(s, 9)).toBe('')
  })
  it('l’onglet Vie passe dans le journal, le livre d’or et les pensées, seulement quand c’est vrai', () => {
    const s = played()
    const possible = () => ANGLES.filter((x) => x.when(s, { days: 7, riders: 700, sat: 70, top: s.history[0], before: null })).map((x) => x.id)
    const said = () => REVIEW_TEMPLATES.filter((x) => x.id.startsWith('v-') && x.when(s)).map((x) => x.id)
    expect(possible().filter((x) => /^(fete|guide|tresor|eleve|faune|megaride)/.test(x))).toEqual([])
    expect(said()).toEqual([])
    const [m, r, cl] = PUBLICS[0].likes
    Object.assign(s.content.counters, { 'fete:dernier': 1, 'fete:jour': 8, 'fete:joue:musique': m + 1, 'fete:joue:repas': r + 1, 'fete:joue:clou': cl + 1, 'tresor:pas': 2, 'tresor:jour': 7, 'eleve:cours': LESSONS, 'eleve:jour': 8, 'guide:jour': 7, 'guide:parc': 0, 'guide:note': 3 })
    expect(possible()).toEqual(expect.arrayContaining(['fete', 'tresor', 'eleve', 'guide-haut']))
    expect(said()).toEqual(['v-fete', 'v-pelles', 'v-suzon', 'v-guide'])
    s.totalDays += 9 // une semaine plus tard, ce n'est plus une nouvelle
    expect(possible()).not.toContain('fete')
    expect(possible()).not.toContain('guide-haut')
  })
  it('un sujet qui revient a trois versions, sans trou, puis on reprend', () => {
    const s = played(), w = { days: 7, riders: 700, sat: 70, top: s.history[0], before: { days: 7, riders: 400, sat: 60 } }
    const stories = { ...MORE_UNES, ...STORY_UNES }, flat = [...Object.values(stories), ...Object.values(LOCAL_UNES)].flat(2)
    expect(new Set(flat).size).toBe(flat.length)
    for (const t of [...flat, ...MORE_SAGA]) expect(t).not.toMatch(/['"]/)
    for (const [id, more] of Object.entries(stories)) {
      const a = ANGLES.find((x) => x.id === id)!
      expect(a, id).toBeTruthy()
      for (const [title, lead] of more) { expect(title.length, title).toBeLessThanOrEqual(75); expect(lead.length, lead).toBeLessThanOrEqual(190) }
      const told = [0, 1, 2].map((n) => article(s, w, a, n))
      expect(new Set(told.map((x) => x[0])).size, id).toBe(3)
      expect(told.flat().join(' '), id).not.toMatch(/undefined|NaN|[{}]/)
      expect(article(s, w, a, 3)).toEqual(told[0])
    }
    // chaque grande histoire et chaque habitué, d'ici ou d'ailleurs, a les siennes
    for (const x of SAGAS) expect(STORY_UNES['saga-' + x.id], x.id).toHaveLength(2)
    for (const x of REGULARS) expect(STORY_UNES[x.id], x.id).toHaveLength(2)
    expect(Object.keys(LOCAL_UNES).sort()).toEqual([...CANYON_REGULARS, ...ISLE_REGULARS].map((x) => x.id).sort())
    for (const [title, lead] of Object.values(LOCAL_UNES).flat()) { expect(title.length, title).toBeLessThanOrEqual(75); expect(lead.length, lead).toBeLessThanOrEqual(190) }
    expect(flat.join()).not.toMatch(/« [^»]*« /)
    // les sujets toujours possibles sont ceux qui reviennent le plus
    for (const a of ANGLES.filter((x) => x.weight === 1)) expect(MORE_UNES[a.id], a.id).toBeTruthy()
  })
  it('quarante gazettes : presque tout le fonds est lu avant de resservir', () => {
    const s = played(), rnd = seeded(5), titles: string[] = []
    s.reputation = 50
    for (let i = 0; i < 40; i++) { titles.push(writeGazette(s, rnd)!.title); s.day = [8, 15, 22, 1][(i + 1) % 4]; s.totalDays += 7 }
    // dans ce parc presque vide, le fonds se réduit à quelques sujets : on en lit au moins neuf versions sur dix
    const w = { days: 7, riders: 700, sat: 70, top: s.history[0], before: null }
    const stock = ANGLES.filter((a) => a.when(s, w)).reduce((n, a) => n + 1 + ((MORE_UNES[a.id] ?? STORY_UNES[a.id])?.length ?? 0), 0)
    expect(new Set(titles).size).toBeGreaterThanOrEqual(Math.min(titles.length, stock) * 0.9)
  })
  it('chaque une parle juste : aucun trou dans les textes', () => {
    const s = played()
    const w = { days: 7, riders: 700, sat: 70, top: s.history[0], before: { days: 7, riders: 400, sat: 60 } }
    for (const a of ANGLES) expect(a.title(s, w) + a.lead(s, w), a.id).not.toMatch(/undefined|NaN/)
  })
})

describe('légendes des pistes', () => {
  it('quatre chapitres par piste, sur les trois montagnes', () => {
    expect(Object.keys(LEGENDS.alpes)).toEqual(PISTES.map((p) => p.id))
    for (const w of [LEGENDS.canyon, LEGENDS.ile]) expect(Object.keys(w)).toEqual(['t1', 't2', 't3'])
    const all = Object.values(LEGENDS).flatMap((w) => Object.values(w).flat())
    expect(new Set(all).size).toBe(44)
  })
  it('se dévoile dans l’ordre, un chapitre par soir, et reste acquise', () => {
    const s = newGame()
    const gems = s.gems
    const p = s.pistes.lac
    expect(legendKnown(s, 'lac')).toBe(1)
    p.lit = true
    tellLegends(s)
    expect(legendKnown(s, 'lac')).toBe(1)
    p.slots = p.slots.map(() => 'virage')
    p.lv = p.slots.map(() => 1)
    for (const n of [2, 3, 4, 4]) { tellLegends(s); expect(legendKnown(s, 'lac')).toBe(n) }
    expect(legendNext(s, 'lac')).toBeUndefined()
    expect(s.gems).toBe(gems + 3 * LEGEND_GEMS)
    p.slots = p.slots.map(() => null)
    expect(legendKnown(deserialize(serialize(s))!, 'lac')).toBe(4)
  })
})

describe('gérants', () => {
  it('chaque gérant a un nom et une histoire en quatre temps, racontée au fil des formations', () => {
    expect(Object.keys(STAFF).sort()).toEqual(Object.values(BUILDINGS).filter((b) => b.managerCost).map((b) => b.id).sort())
    expect(new Set(Object.values(STAFF).map((x) => x.name)).size).toBe(Object.keys(STAFF).length)
    expect(new Set(Object.values(STAFF).flatMap((x) => x.lines)).size).toBe(4 * Object.keys(STAFF).length)
    expect(Object.keys(STAFF_DAYS).sort()).toEqual(Object.keys(STAFF).sort())
    const days = Object.values(STAFF_DAYS).flat()
    expect(new Set(days).size).toBe(days.length)
    for (const t of days) expect(t.length, t).toBeLessThanOrEqual(130)
    expect(staffDay('cafe', 3)).toBeNull()
    expect(new Set([2, 4, 6, 8].map((d) => staffDay('cafe', d))).size).toBe(4)
    expect(STAFF_STEPS.at(-1)).toBeLessThanOrEqual(MANAGER_MAX)
    expect([0, 1, 2, 5, 10].map((l) => staffLines('cafe', l).length)).toEqual([1, 1, 2, 3, 4])
    expect([staffNext(0), staffNext(4), staffNext(10)]).toEqual([2, 5, undefined])
  })
  it('un gérant formé vient avec sa demande, une seule fois, et jamais deux gérants coup sur coup', () => {
    expect(STAFF_DILEMMAS.map((d) => d.staff!).sort()).toEqual(Object.keys(STAFF).sort()) // chaque gérant a la sienne
    for (const d of STAFF_DILEMMAS) expect(d.title + d.text, d.id).toContain(STAFF[d.staff!]!.name)
    const s = newGame()
    s.totalDays = 20
    staffVisits(s)
    expect(s.content.followUps).toEqual([])
    s.buildings.caisse.mlv = STAFF_LEVEL
    s.buildings.cafe.mlv = STAFF_LEVEL
    s.lots[LOTS.find((l) => !l.initial)!.id].building = 'cafe'
    for (s.totalDays = 21; s.totalDays < 40; s.totalDays++) staffVisits(s)
    expect(s.content.followUps).toEqual([{ id: 'gerant-caisse', day: 23 }, { id: 'gerant-cafe', day: 27 }])
    // sans son café, Gaspard attend
    s.content.followUps = [{ id: 'gerant-cafe', day: 27 }]
    for (const l of LOTS) if (s.lots[l.id].building === 'cafe') s.lots[l.id].building = null
    planDilemma(s)
    expect(s.content.dilemmaNext).not.toBe('gerant-cafe')
    expect(s.content.followUps).toHaveLength(1)
  })
})

describe('pensées des riders', () => {
  it('chaque rider a toujours quelque chose à dire, dans toutes les situations d’une journée', () => {
    const s = newGame()
    s.price = 5
    const said = new Set<string>()
    for (let i = 0; i < 9000; i++) {
      sim.tick(s, 0.1)
      if (i % 20) continue
      for (const r of s.riders) {
        const list = thoughtsOf(s, r)
        expect(list.length, r.phase).toBeGreaterThan(0)
        const t = riderThought(s, r, i / 20)
        expect(t).not.toMatch(/undefined|NaN/)
        said.add(t.split(' : ')[1])
      }
    }
    expect(said.size).toBeGreaterThan(20)
  })
  it('on attrape le rider sous le doigt, jamais celui qui est dans la navette', () => {
    const s = newGame()
    for (let i = 0; i < 400 && !s.riders.length; i++) sim.tick(s, 0.1)
    const r = s.riders[0]
    expect(riderAt(s, r.x, r.y - 10, 20)).toBe(r)
    expect(riderAt(s, r.x + 500, r.y, 20)).toBeNull()
    r.phase = 'inNavette'
    s.riders = [r]
    expect(riderAt(s, r.x, r.y - 10, 20)).toBeNull()
  })
})

describe('verso des cartes de l’album', () => {
  it('chaque carte trouvée a quelque chose à raconter', () => {
    expect(Object.keys(ELEMENT_LORE).sort()).toEqual(ELEMENTS.map((e) => e.id).sort())
    expect(Object.keys(SOUVENIR_LORE).sort()).toEqual(SOUVENIRS.map((x) => x.from).sort())
    const s = newGame()
    for (const st of STARS) s.stars[st.id] = { visits: 1, review: 'Très bien.' }
    for (const p of ALBUM) for (const i of p.items) {
      const back = typeof i.back === 'function' ? i.back(s) : i.back
      expect(back?.length, i.key).toBeGreaterThan(8)
      expect(back, i.key).not.toMatch(/undefined|, puis \./)
    }
  })
})

describe('Casques d’or', () => {
  it('quatre prix à chaque fois, même dans un parc tout neuf, et un palmarès qui change', () => {
    const s = newGame()
    const first = giveAwards(s)
    expect(first).toHaveLength(AWARDS)
    s.content.yearbook = [{} as never]
    expect(giveAwards(s).map((a) => a.prize)).not.toEqual(first.map((a) => a.prize))
  })
  it('douze saisons pareilles : des titres, des cérémonies et des mots qui changent', () => {
    expect(MORE_WORDS_SAID.length).toBe(PRIZES.length) // tout nouveau prix a ses deux mots
    const titles = Object.values(SEASON_TITLES).flat(), words = MORE_WORDS_SAID.flat()
    expect(new Set([...titles, ...words, ...CEREMONIES]).size).toBe(titles.length + words.length + CEREMONIES.length)
    for (const t of [...titles, ...CEREMONIES]) expect(t.length, t).toBeLessThanOrEqual(48)
    for (const t of [...titles, ...CEREMONIES, ...words]) expect(t).not.toMatch(/['"]/)
    for (const t of words) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame(), named: string[] = [], evenings: string[] = [], said: [string, string][] = []
    for (let i = 0; i < 12; i++) {
      s.totalDays += 28; s.stats.riders += 900; s.content.counters.races = (i + 1) * 5
      const page = writePage(s)!
      named.push(page.title); evenings.push(ceremony(s)); said.push(...page.awards!.map((a): [string, string] => [a.prize, a.word]))
    }
    expect(new Set(s.content.yearbook.map((p) => p.margin))).toEqual(new Set(MARGINS.alpes.courses))
    expect(new Set(named.slice(0, 5))).toEqual(new Set(SEASON_TITLES.courses))
    expect(evenings.slice(0, 6)).toEqual(CEREMONIES)
    // un prix qui revient n'a jamais deux fois de suite le même commentaire
    const last: Record<string, string> = {}
    for (const [prize, w] of said) { expect(last[prize]).not.toBe(w); last[prize] = w }
  })
  it('dans la marge : chaque genre de saison a ses phrases, propres à chaque montagne', () => {
    const all = Object.values(MARGINS).flatMap((m) => Object.values(m).flat())
    expect(new Set(all).size).toBe(all.length)
    for (const t of [...all, ...REMEMBERED]) { expect(t.length, t).toBeLessThanOrEqual(110); expect(t).not.toMatch(/['"%]/) }
    for (const t of [...Object.values(MARGINS.canyon), ...Object.values(MARGINS.ile)].flat()) expect(t).not.toMatch(/sapin|vache|neige|forêt|vallée|marmotte/i)
  })
  it('on retient une grande histoire avant une autre réponse, et un chiffre rond en dernier', () => {
    const s = newGame(), long = DILEMMAS.find((d) => d.id === 'marthe1')!
    const other = DILEMMAS.find((d) => d.img.startsWith('histoires/') && !TALES.some((t) => taleSteps(t).includes(d.id)))!
    const line = (title: string, text: string, img: string) => ({ day: 10, year: 1, title, text, img })
    const plate = line('5 000 descentes : L’Arche', 'x', 'histoires/plaque')
    const kept = (journal: GameState['content']['journal']) => { const p = structuredClone(s); p.totalDays = 29; p.content.journal = journal; return writePage(p)!.text }
    const tale = line(long.title, long.choices[0].text, long.img), told = line(other.title, other.choices[0].text, other.img)
    expect(kept([plate, told, tale])).toContain(long.title)
    expect(kept([plate, told])).toContain(other.title)
    expect(kept([plate, line('Une rencontre', 'x', 'portraits/star1')])).toContain('Une rencontre')
    expect(kept([plate])).toContain('5 000 descentes')
  })
  it('chaque prix a un lauréat dans une partie avancée, et un palmarès abîmé est retiré', () => {
    const s = newGame()
    s.pistes.lac.slots = ['virage', 'bosses', 'table', 'virage']
    s.buildings.caisse.manager = true
    s.content.counters['groupe:club'] = 2
    s.content.flags.mascotte = true
    s.stars.star1 = { visits: 2 }
    s.content.records = { 'descente:lac': { value: 200, name: 'Inès', year: 1 } }
    for (const p of PRIZES) {
      const a = p(s)!
      expect(Object.values(a).join(' ')).not.toMatch(/undefined|NaN/)
      expect(a.winner.length).toBeGreaterThan(2)
    }
    s.totalDays = 20
    const page = writePage(s, true)!
    expect(deserialize(serialize(s))!.content.yearbook[0].awards).toEqual(page.awards)
    page.awards = [null] as never
    page.margin = 3 as never
    expect(deserialize(serialize(s))!.content.yearbook[0].awards).toBeUndefined()
    expect(deserialize(serialize(s))!.content.yearbook[0].margin).toBeUndefined()
  })
})

describe('mot laissé pendant l’absence', () => {
  it('chaque gérant a sept mots, et seuls les gérants engagés écrivent', () => {
    expect(Object.keys(NOTES).sort()).toEqual(Object.keys(STAFF).sort())
    const all = Object.values(NOTES).flat()
    expect(new Set(all).size).toBe(7 * Object.keys(NOTES).length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(130)
    const s = newGame()
    expect(absenceNote(s, 600)).toBeNull()
    s.buildings.caisse.manager = true
    s.buildings.cafe.manager = true // engagé, mais le café n'est pas construit
    const seen = new Set([0, 1, 2, 3.7, 4, 5, 6].map((n) => absenceNote(s, n)!.text))
    expect([...seen].sort()).toEqual([...NOTES.caisse!].sort())
  })
})

describe('duel contre Mega Ride', () => {
  const day = (s: ReturnType<typeof newGame>, riders: number, sat = 70) => {
    s.history = [...s.history, { day: s.totalDays, riders, sat, revenue: riders * 30 }].slice(-28)
    s.totalDays++
    tickDuel(s)
  }
  const ready = () => {
    const s = newGame()
    s.content.seen.concurrent = 1
    for (let i = 0; i < DUEL_DAYS && !duel(s); i++) day(s, 100)
    return s
  }
  it('dure sept jours, récompense une victoire, puis laisse souffler', () => {
    const s = ready()
    const gems = s.gems
    expect(duel(s)).toMatchObject({ kind: 0, day: 0, score: 0, rival: 0 })
    for (let i = 0, n = 100; i < DUEL_DAYS; i++) day(s, n *= 1.4)
    expect([duelWins(s), duelLosses(s), s.gems - gems]).toEqual([1, 0, DUEL_GEMS])
    expect(duel(s)).toBeNull()
    expect(s.content.journal[0].text).toBe(spoken(DUEL_WON[0]))
  })
  it('une semaine plus faible est perdue, sans rien coûter', () => {
    const s = ready()
    const { gems, money } = s
    for (let i = 0, n = 100; i < DUEL_DAYS; i++) day(s, n *= 0.8)
    expect([duelWins(s), duelLosses(s), s.gems, s.money]).toEqual([0, 1, gems, money])
    expect(s.content.journal[0].text).toBe(spoken(DUEL_LOST[0]))
  })
  it('les petits plaisirs comparent la recette par visiteur, le grand jour la meilleure journée', () => {
    const on = (kind: number) => { const s = ready(); s.content.counters['duel:terrain'] = kind; return s }
    const purse = on(DUEL_KINDS.findIndex((k) => k.id === 'panier'))
    for (const n of [100, 300, 50]) day(purse, n)
    expect(duel(purse)!.score).toBe(30) // toujours 30 € par visiteur, quelle que soit la foule
    expect(Math.abs(duel(purse)!.rival / 30 - 1)).toBeLessThan(0.08)
    const peak = on(DUEL_KINDS.findIndex((k) => k.id === 'pic'))
    for (const n of [100, 300, 50, 60]) day(peak, n)
    expect(duel(peak)!.score).toBe(300)
    expect(duel(peak)!.rival).toBeGreaterThan(300 * 0.78 - 1)
    expect(duel(peak)!.rival).toBeLessThan(300 * 1.03 + 1)
  })
  it('un nouveau parc en pleine semaine annule le duel', () => {
    const s = ready()
    day(s, 200)
    s.history = []
    for (let i = 0; i < DUEL_DAYS - 1; i++) day(s, 200)
    expect([duelWins(s), duelLosses(s), duel(s)]).toEqual([0, 0, null])
  })
  it('la rivalité se termine à la huitième victoire', () => {
    const s = ready()
    let riders = 110, before = s.gems
    for (let i = 0; i < 200 && duelWins(s) < DUEL_WINS; i++) { before = s.gems; day(s, riders *= 1.5, 99) }
    expect([duelWins(s), s.gems - before]).toEqual([DUEL_WINS, DUEL_FINAL_GEMS])
    expect(duel(s)).toBeNull()
    expect(DUEL_WON).toHaveLength(DUEL_WINS)
  })
  it('ensuite, des matchs amicaux : comptés à part, et un bon conseil est récompensé sans toucher aux scores', () => {
    const s = ready()
    s.content.counters['duel:debut'] = 0
    s.content.counters['duel:gagnes'] = DUEL_WINS
    s.content.counters['duel:repos'] = 0
    expect(friendly(s)).toBe(true)
    day(s, 100)
    expect(duel(s)).not.toBeNull()
    expect(FRIEND_BOASTS[0]).toContain(boast(s, 0))
    day(s, 200)
    const { rival } = duel(s)!, gems = s.gems
    const asks = ADVICE[0].find((p) => p.rumour === ployOf(s)!.rumour)!
    expect(counterPloy(s, ployOf(s)!.answers.indexOf(asks.answer))).toBe(true)
    expect([ployOf(s)!.after, s.gems - gems, duel(s)!.rival]).toEqual([asks.win, FRIEND_GEMS.advice, rival])
    for (let i = 0, n = 200; i < DUEL_DAYS - 1; i++) day(s, n *= 2)
    expect([duelWins(s), friendWins(s), s.gems - gems]).toEqual([DUEL_WINS, 1, FRIEND_GEMS.advice + FRIEND_GEMS.won])
    expect(duel(s)).toBeNull()
    for (const l of [ADVICE, FRIEND_BOASTS]) for (const x of l) expect([l.length, x.length]).toEqual([DUEL_KINDS.length, 3])
    s.content.seen['rival-fin'] = 1
    for (let i = 0; i < 20; i++) day(s, 100)
    expect(duel(s)).toBeNull()
  })
  it('Mega Ride s’annonce tout seul au niveau 5, une seule fois', () => {
    const s = newGame()
    s.xp = 1e6
    tickDuel(s); tickDuel(s)
    expect(s.content.followUps.filter((f) => f.id === 'concurrent')).toHaveLength(1)
  })
})

describe('objets trouvés', () => {
  it('au plus un objet par jour, chacun rendu une seule fois à son propriétaire', () => {
    const s = newGame()
    const gems = s.gems
    for (let d = 0; d < 400; d++) {
      s.totalDays++
      returnItem(s)
      const got = Array.from({ length: 5 }, () => findItem(s)).filter(Boolean)
      expect(got.length).toBeLessThanOrEqual(1)
    }
    expect(LOST_ITEMS.every((x) => isFound(s, x.id) && isReturned(s, x.id))).toBe(true)
    expect(s.gems - gems).toBe(LOST_ITEMS.length * RETURN_GEMS)
    expect(FIND_CHANCE).toBeLessThan(1)
  })
  it('chaque propriétaire donne de ses nouvelles, une fois, un colis tous les trois jours au plus', () => {
    expect(Object.keys(THANKS).sort()).toEqual(ALL_ITEMS.map((x) => x.id).sort())
    for (const t of Object.values(THANKS)) { expect(t.length, t).toBeLessThanOrEqual(170); expect(t).not.toMatch(/['"]/) }
    const s = newGame(), days: number[] = []
    s.totalDays = 20
    thankYou(s)
    expect(s.news).toHaveLength(0)
    LOST_ITEMS.forEach((x, i) => { s.content.counters['objet:' + x.id] = 5; s.content.counters['rendu:' + x.id] = 10 + i })
    const gems = s.gems
    for (s.totalDays = 40; s.totalDays < 140; s.totalDays++) { const n = thanked(s); thankYou(s); if (thanked(s) > n) days.push(s.totalDays) }
    expect([thanked(s), s.gems - gems]).toEqual([LOST_ITEMS.length, LOST_ITEMS.length * THANKS_GEMS])
    expect(LOST_ITEMS.every((x) => isThanked(s, x.id) && s.content.counters['merci:' + x.id] - s.content.counters['rendu:' + x.id] >= THANKS_AFTER)).toBe(true)
    expect(days.every((d, i) => !i || d - days[i - 1] >= THANKS_REST)).toBe(true)
  })
  it('chaque objet a son dessin', () => {
    expect(new Set(ALL_ITEMS.map((x) => x.id)).size).toBe(ALL_ITEMS.length)
    for (const w of ['alpes', 'canyon', 'ile']) expect(ALL_ITEMS.filter((x) => x.world === w)).toHaveLength(4)
    for (const x of ALL_ITEMS) expect(files.has(`/public/art/objets/${x.id}.png`), x.id).toBe(true)
  })
})

describe('nom du parc', () => {
  it('nettoie ce que le joueur écrit, sans couper un émoji en deux', () => {
    expect(cleanName('  «Les\n Mille   Virages» ')).toBe('Les Mille Virages')
    expect(cleanName('   ')).toBeNull()
    expect([...cleanName('🚵'.repeat(60))!]).toHaveLength(NAME_MAX)
  })
  it('le peintre passe une seule fois, et son choix est gardé dans la sauvegarde', () => {
    const s = newGame()
    s.totalDays = 5
    schedulePainter(s, 1)
    expect(s.content.followUps).toEqual([])
    schedulePainter(s, 2); schedulePainter(s, 2)
    expect(s.content.followUps).toEqual([{ id: 'enseigne', day: 6 }])
    s.content.dilemma = NAME_DILEMMA.id
    resolveDilemma(s, 0, 0.5)
    expect(`« ${s.content.parkName} »`).toBe(NAME_DILEMMA.choices[0].label)
    expect(deserialize(serialize(s))!.content.parkName).toBe(s.content.parkName)
    setParkName(s, '')
    expect(s.content.parkName).toBeNull()
  })
  it('un nom proposé tient toujours sur le panneau', () => {
    for (const c of NAME_DILEMMA.choices) if (c.out.name) expect(cleanName(c.out.name)).toBe(c.out.name)
  })
})

describe('pronostic du comptoir', () => {
  const ready = (format = 'descente') => {
    const s = newGame()
    s.competition = { pisteId: 'lac', day: 9, tier: 0, format }
    s.totalDays = 9
    return s
  }
  it('le bon vainqueur rapporte des gemmes, et le meilleur des deux marque un point', () => {
    for (const f of FORMATS) {
      const s = ready(f.id)
      const list = favourites(s, f.id)
      expect(list).toHaveLength(PRONO_FIELD)
      expect(list.map((p) => p.name)).toContain(rogerProno(s))
      expect(settleProno(s, PROS)).toBeNull() // pas de pronostic, pas de résultat
      const i = list.findIndex((p) => p.name !== rogerProno(s))
      expect(setProno(s, list[i].name)).toBe(true)
      const gems = s.gems
      settleProno(s, [list[i], ...PROS.filter((p) => p !== list[i])])
      expect(s.gems - gems).toBe(PRONO_WIN[i])
      expect(pronoScore(s)).toEqual({ me: 1, roger: 0, wins: 1 })
    }
  })
  it('ne vaut que pour la course prévue, et seulement pour un coureur proposé', () => {
    const s = ready()
    expect(setProno(s, 'Personne')).toBe(false)
    const name = favourites(s, 'descente')[0].name
    setProno(s, name)
    expect(myProno(s)).toBe(name)
    s.competition!.day = 15
    expect(myProno(s)).toBeNull()
    s.competition = null
    expect(setProno(s, name)).toBe(false)
  })
  it('trouver le vainqueur reste rare : le favori ne gagne pas à tous les coups', () => {
    const s = ready()
    const name = favourites(s, 'descente')[0].name
    let won = 0
    for (let i = 0; i < 2000; i++) if (runRace('descente')[0].name === name) won++
    expect(won / 2000).toBeGreaterThan(0.08)
    expect(won / 2000).toBeLessThan(0.5)
  })
})

describe('carnet de Dérailleur', () => {
  it('un soin par jour, le bon compte double, et tous les tours s’apprennent', () => {
    const s = newGame()
    expect(careDog(s, 'jouer')).toBeNull() // pas encore adopté
    s.content.flags.mascotte = true
    const gems = s.gems, moods = new Set<string>()
    for (let d = 0; d < 60; d++) {
      s.totalDays++
      const want = dogMood(s).id, before = dogBond(s)
      moods.add(want)
      const id = d % 2 ? want : CARES.find((c) => c.id !== want)!.id
      expect(careDog(s, id)!.right).toBe(id === want)
      expect(dogBond(s) - before).toBe(id === want ? 2 : 1)
      expect(careDog(s, want)).toBeNull()
    }
    expect(moods.size).toBe(CARES.length)
    expect(learned(s)).toHaveLength(TRICKS.length)
    expect(s.gems - gems).toBe(TRICKS.length * TRICK_GEMS + secretsRead(s) * SECRET_GEMS)
  })
  it('chaque envie et chaque tour a son dessin, et Dérailleur se présente une seule fois', () => {
    for (const x of [...CARES, ...TRICKS]) expect(files.has(`/public/art/chien/${x.img}.png`), x.img).toBe(true)
    const s = newGame()
    s.totalDays = 7
    scheduleDog(s); scheduleDog(s)
    expect(s.content.followUps).toEqual([{ id: 'chien', day: 8 }])
  })
})

describe('cartes des anciens parcs', () => {
  it('chaque parc transmis écrit quatre fois, à son rythme, puis se tait', () => {
    const s = newGame()
    for (let d = 0; d < 20; d++) { s.totalDays++; tickCards(s) }
    expect(s.content.journal).toEqual([]) // aucun parc transmis
    s.prestige.count = 3
    const gems = s.gems
    let last = s.totalDays, seen = 0
    for (let d = 0; d < 100; d++) {
      s.totalDays++
      tickCards(s)
      const n = formerParks(s).reduce((a, p) => a + p.cards.length, 0)
      if (n === seen) continue
      expect(n - seen).toBe(1)
      expect(s.totalDays - last).toBeGreaterThanOrEqual(CARD_EVERY)
      last = s.totalDays; seen = n
    }
    expect(seen).toBe(12)
    expect(s.gems - gems).toBe(3 * (3 * CARD_GEMS + LAST_CARD_GEMS))
  })
  it('après la quatrième carte, une seule visite par parc, gardée dans l’album', () => {
    const s = newGame(), gems = s.gems
    s.prestige.count = 7
    s.content.counters['carte:1'] = 3
    expect(payVisit(s, 1, 0)).toBeNull()
    s.content.counters['carte:1'] = s.content.counters['carte:7'] = 4
    expect(payVisit(s, 1, 5)).toBeNull()
    expect(payVisit(s, 1, 1)!.visit).toBe(VISITS.Huguette.ways[1])
    expect(payVisit(s, 1, 0)).toBeNull()
    expect(formerParks(s).filter((p) => invited(s, p)).map((p) => p.no)).toEqual([7]) // la même personne, l’autre parc
    expect(payVisit(s, 7, 0)).not.toBeNull()
    expect([0, 1].map((w) => visited(s, visitKey(HEIRS[0], w)))).toEqual([true, true])
    expect(s.gems - gems).toBe(2 * VISIT_GEMS)
    expect(formerParks(s).find((p) => p.no === 7)!.cards).toEqual(LATER_CARDS[0])
    expect(Object.keys(VISITS)).toEqual(HEIRS.map((h) => h.name))
    expect(LATER_CARDS.length).toBe(HEIRS.length)
    expect(new Set([...HEIRS.map((h) => h.cards), ...LATER_CARDS].flat()).size).toBe(8 * HEIRS.length)
  })
  it('repreneurs : dessins présents, textes tous différents, noms de parc retrouvés', () => {
    for (const h of HEIRS) expect(files.has(`/public/art/${h.img}.png`), h.img).toBe(true)
    expect(new Set(HEIRS.flatMap((h) => h.cards)).size).toBe(4 * HEIRS.length)
    const s = newGame()
    setParkName(s, 'Pic et Pédale')
    s.totalDays = 12
    writePage(s, true)
    s.prestige.count = 1
    expect(formerParks(s)[0].name).toBe('Pic et Pédale')
  })
})

describe('portraits des gérants', () => {
  it('chaque groupe joint un mot différent selon ses visites', () => {
    const s = newGame()
    expect(Object.keys(REQUESTS).sort()).toEqual(GROUPS.map((g) => g.id).sort())
    for (const g of GROUPS) {
      const said = [0, 1, 2, 3].map((n) => { s.content.counters['groupe:' + g.id] = n; return requestLine(s, g.id) })
      expect(new Set(said).size, g.id).toBe(3)
    }
  })
  it('mot du soir : court, illustré, chaque gérant a les siens, et il change d’un soir à l’autre', () => {
    expect(Object.keys(EVENING_STAFF).sort()).toEqual(Object.keys(STAFF).sort())
    const all = [...Object.values(EVENING_STAFF).flat(), ...EVENING_SCENES.flatMap((x) => x.lines), ...EVENING_PLAIN, ...EVENING_DOG]
    expect(new Set(all).size).toBe(all.length)
    for (const l of all) expect(l.length, l).toBeLessThan(125)
    const s = newGame()
    expect(eveningWord(s)).toBeNull()
    s.lastDay = { ...s.today, riders: 40, satisfaction: 70 }
    s.weather = 'soleil'
    s.buildings.caisse.manager = true
    const said = Array.from({ length: 24 }, (_, i) => { s.totalDays = i + 1; return eveningWord(s)! })
    said.forEach((w, i) => { expect(files.has(`/public/art/${w.img}.png`), w.img).toBe(true); if (i) expect(w.text).not.toBe(said[i - 1].text) })
    expect(said.some((w) => w.who === STAFF.caisse!.name)).toBe(true)
    for (const x of EVENING_SCENES) expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true)
    s.weather = 'orage'
    s.totalDays = 1
    expect(EVENING_SCENES.find((x) => x.id === 'orage')!.lines).toContain(eveningWord(s)!.text)
  })
  it('ouvertures : chaque bâtiment et chaque piste à acheter a sa cérémonie', () => {
    for (const b of CONSTRUCTIBLES) expect(BUILDING_OPENINGS[b.id], b.id).toBeTruthy()
    for (const w of ['alpes', 'canyon', 'ile'] as const) {
      const ids = Object.keys(LEGENDS[w]).filter((id) => id !== 't1' && !PISTES.some((p) => p.id === id && !p.unlockCost))
      expect(Object.keys(TRAIL_OPENINGS[w]).sort()).toEqual(ids.sort())
      for (const id of ids) for (const again of [false, true]) expect(files.has(`/public/art/${trailOpeningImg(id, w, again)}.png`), id + w).toBe(true)
    }
    const s = newGame()
    openBuilding(s, 'cafe')
    openBuilding(s, 'cafe')
    openTrail(s, 'rouge')
    expect(openTrail(s, 'myrtilles')).toBe(false)
    expect(s.news.map((n) => n.text).slice(-3, -2)).toEqual([BUILDING_OPENINGS.cafe])
    expect(REOPENINGS).toContain(s.news.at(-2)!.text)
    expect(s.news.at(-1)!.img).toBe(trailOpeningImg('rouge'))
  })
  it('surnoms du parc : croissants, uniques, annoncés une seule fois', () => {
    expect(RANKS.map((r) => r.level)).toEqual([...new Set(RANKS.map((r) => r.level))].sort((a, b) => a - b))
    expect(new Set(RANKS.map((r) => r.name)).size).toBe(RANKS.length)
    expect([rankOf(1).level, rankOf(17).level, rankOf(60).level]).toEqual([1, 16, 50])
    expect([newRank(1, 2)?.level, newRank(16, 17), newRank(3, 7)?.level]).toEqual([2, null, 7])
  })
  it('un gérant se présente, puis se confie seulement aux étapes de sa formation', () => {
    const s = newGame()
    const told = Array.from({ length: 11 }, (_, i) => { s.buildings.cafe.mlv = i; return introduce(s, 'cafe') })
    expect(told.flatMap((x, i) => (x ? [i] : []))).toEqual([0, 2, 5, 9])
    expect(introduce(s, 'toilettes')).toBe(false)
  })
  it('vu sur place : huit instants par bâtiment, un différent chaque jour', () => {
    const s = newGame()
    expect(Object.keys(SEEN_HERE).sort()).toEqual(Object.keys(BUILDINGS).sort())
    const all = Object.values(SEEN_HERE).flat()
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(120)
    for (const id of Object.keys(SEEN_HERE) as (keyof typeof SEEN_HERE)[]) {
      expect(new Set([1, 2, 3, 4, 5, 6, 7, 8].map((d) => { s.totalDays = d; return seenHere(s, id) })).size, id).toBe(8)
    }
  })
  it('mot du shaper : trois voix, et il parle de l’état réel de la piste', () => {
    const all = [...Object.values(SHAPERS).flatMap((x) => Object.values(x.says).flat()), ...Object.values(MORE_SHAPER).flatMap((x) => Object.values(x).flat())]
    for (const x of Object.values(MORE_SHAPER)) expect(Object.keys(x)).toHaveLength(8)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(120)
    expect(new Set(all).size).toBe(all.length)
    for (const w of Object.keys(SHAPERS)) expect(files.has(`/public/art/shapers/${w}.png`), w).toBe(true)
    const s = newGame()
    s.weather = 'soleil'
    const p = s.pistes.myrtilles
    p.slots = p.slots.map(() => null)
    expect(trailMood(s, 'myrtilles')).toBe('vide')
    p.cond = 30
    expect(trailMood(s, 'myrtilles')).toBe('usee')
    p.cond = 80
    p.slots[0] = 'virage'
    expect(trailMood(s, 'myrtilles')).toBe('reste')
    const said = new Set<string>()
    for (let d = 0; d < 12; d++) { s.totalDays = d; said.add(shaperWord(s, 'myrtilles').text) }
    expect(said.size).toBe(5)
    expect(shaperWord(s, 'myrtilles').text).not.toBe('')
  })
  it('défi du jour : Roger a un mot pour chacun, et un autre quand il est gagné', () => {
    expect(Object.keys(DARES).sort()).toEqual(DAILIES.map((d) => d.id).sort())
    const s = newGame()
    s.daily = { id: 'riders', target: 1, claimed: false, done: false, day: 1 }
    expect(DARES.riders.dare).toContain(rogerSays(s))
    s.daily.done = true
    expect(rogerSays(s)).toBe(DARES.riders.win)
    // un mot différent à chacun des sept premiers passages, et le même toute la journée
    const said: [string, string][] = Array.from({ length: 7 }, () => { noteDare(s, 'riders'); s.daily!.done = false; const a = rogerSays(s)!; s.daily!.done = true; return [a, rogerSays(s)!] })
    expect([new Set(said.map((x) => x[0])).size, new Set(said.map((x) => x[1])).size]).toEqual([7, 7])
    expect(rogerSays(s)).toBe(said[6][1])
    for (const more of [MORE_DARES, LAST_DARES]) expect(Object.keys(more).sort()).toEqual(Object.keys(DARES).sort())
    const all = [...Object.values(DARES).flatMap((d) => [...d.dare, d.win]), ...[...Object.values(MORE_DARES), ...Object.values(LAST_DARES)].flatMap((d) => [...d.dare, ...d.win])]
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(115)
  })
  it('le même défi du jour ne revient pas avant quatre jours', () => {
    const s = newGame(), last: Record<string, number> = {}
    for (s.totalDays = 1; s.totalDays < 200; s.totalDays++) {
      rollDaily(s)
      const id = s.daily!.id
      if (last[id]) expect(s.totalDays - last[id], id).toBeGreaterThanOrEqual(4)
      last[id] = s.totalDays
    }
  })
  it('terrains : un lieu-dit et une histoire par terrain, sur chaque montagne', () => {
    const lots = LOTS.filter((l) => !l.initial)
    const all = Object.values(PLACES).flat()
    expect(new Set(all.flat()).size).toBe(all.length * 2)
    for (const w of ['alpes', 'canyon', 'ile'] as const) {
      expect(PLACES[w]).toHaveLength(lots.length)
      for (const l of lots) expect(placeOf(l.id, w)?.name.length, l.id).toBeLessThan(26)
    }
    expect(placeOf('l-caisse')).toBeNull()
    expect(WORKSITE).toContain(worksiteLine('l-centre', 3))
  })
  it('le grand jeu : cinq questions vraies sur le parc, une seule bonne réponse, une fois par numéro', () => {
    const s = newGame(), free = LOTS.filter((l) => !l.initial), paper = (no: number) => { s.content.gazette = [{ no, day: s.totalDays, title: '', lead: '', img: 'snack', story: '', saga: '', ad: '', tip: '' }] }
    expect(quiz(s)).toBeNull()
    paper(1)
    expect(quiz(s)).toBeNull() // parc trop jeune : pas de quoi poser cinq questions
    ;(['snack', 'atelier', 'photo'] as const).forEach((id, i) => { Object.assign(s.lots[free[i].id], { owned: true, building: id, buildLeft: 0 }); s.buildings[id].manager = true })
    Object.assign(s.content.counters, { ['animal:' + ANIMALS[0].id]: 1, ['objet:' + LOST_ITEMS[0].id]: 1, 'serviette:0': 3 })
    s.stars.star1 = { visits: 1 }; s.stats.riders = 1234
    s.history = [1, 2, 3, 4, 5, 6, 7].map((day) => ({ day, revenue: 900 + day, riders: 30, sat: 70 }))
    s.pistes[PISTES[0].id].slots[0] = 'virage'
    s.content.counters['habitue:' + REGULARS[0].id] = 1
    const seen = new Set<string>()
    for (let no = 1; no <= 60; no++) {
      paper(no)
      const run = quiz(s)!
      expect(run).toHaveLength(QUIZ_SIZE)
      expect(quiz(s)).toEqual(run) // la même grille tant qu'on n'a pas répondu
      for (const q of run) {
        seen.add(q.ask)
        expect(new Set(q.options).size, q.ask).toBe(3); expect(q.right).toBeGreaterThanOrEqual(0)
        expect(q.ask.length + q.why.length, q.ask).toBeLessThanOrEqual(300)
        for (const o of q.options) expect(o.length, o).toBeLessThanOrEqual(45)
      }
    }
    const dice = (n: number) => n - 1
    for (const id of Object.keys(MAKERS)) if (id !== 'habitue') expect(MAKERS[id](s, dice), id).not.toBeNull()
    expect(MAKERS.recette(s, dice)!.options[MAKERS.recette(s, dice)!.right]).toBe('Le jour 7')
    expect(seen.size).toBeGreaterThanOrEqual(12)
    const gems = s.gems
    expect(finishQuiz(s, 5)).toMatchObject({ gems: QUIZ_GEMS[5] })
    expect([s.gems - gems, quizDone(s), quiz(s), finishQuiz(s, 5), quizGood(s)]).toEqual([QUIZ_GEMS[5], true, null, null, 5])
    for (const w of QUIZ_WORDS.flat()) expect(w.length, w).toBeLessThanOrEqual(75)
  })
  it('la capsule : un objet et un mot enterrés, déterrés une saison plus tard, avec ce qui a grandi', () => {
    for (const x of KEEPSAKES) { expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true); for (const t of [x.put, x.out]) { expect(t.length, t).toBeLessThanOrEqual(155); expect(t).not.toMatch(/['"]/) } }
    const s = newGame()
    s.totalDays = 3; announceCapsule(s)
    expect([keepsakes(s), s.news.length, bury(s, 0), digUp(s)]).toEqual([[], 0, null, null])
    s.totalDays = 10; announceCapsule(s); announceCapsule(s)
    expect([keepsakes(s).length, s.news.length]).toEqual([3, 1])
    s.stats.riders = 100
    expect(bury(s, keepsakes(s)[1].i)).toContain('100 riders')
    expect([capsuleWait(s), keepsakes(s), digUp(s)]).toEqual([CAPSULE_DAYS, [], null])
    s.totalDays += CAPSULE_DAYS; s.stats.riders = 350; announceCapsule(s)
    expect([s.news.length, capsuleWait(s)]).toEqual([2, 0])
    const gems = s.gems, r = digUp(s)!
    expect(r.since).toContain('250 riders de plus'); expect(r.note).toContain('100 riders')
    expect([s.gems - gems, capsuleWait(s), digUp(s), unearthedCount(s)]).toEqual([CAPSULE_GEMS, null, null, 1])
    s.stats.riders = 0; bury(s, keepsakes(s)[0].i); s.totalDays += 50
    expect(digUp(s)!.since).toMatch(/^Depuis, tout a recommencé/)
    for (let k = 2; k < KEEPSAKES.length; k++) { bury(s, keepsakes(s)[0].i); s.totalDays += CAPSULE_DAYS; digUp(s) }
    expect(unearthedCount(s)).toBe(KEEPSAKES.length)
    expect(keepsakes(s)).toHaveLength(3) // et l'on peut continuer
  })
  it('le plan de table : chaque soirée a un à six plans qui marchent, et une table ratée se rejoue', () => {
    expect(Object.keys(DINNERS).sort()).toEqual(STARS.map((x) => x.id).sort()) // toute nouvelle star doit avoir sa soirée
    for (const t of [...Object.values(TABLE_WISHES).flat(), ...Object.values(DINNERS).flatMap((x) => [x.title, x.text])]) { expect(t).not.toMatch(/['"]/); expect(t.length, t).toBeLessThanOrEqual(150) }
    const s = newGame(), lot = Object.values(s.lots)[0]
    s.totalDays = 9
    expect(seatDinner(s, [0, 1, 2, 3, 4])).toBeNull() // pas de restaurant
    lot.building = 'resto'; lot.buildLeft = 0
    expect(seatDinner(s, [0, 0, 2, 3, 4])).toBeNull()
    const seen = new Set<string>()
    for (let k = 0; k < 60; k++) {
      const d = dinnerNow(s), good = solutions(d), gems = s.gems
      expect(good.length, `soirée ${k}`).toBeGreaterThanOrEqual(1); expect(good.length, `soirée ${k}`).toBeLessThanOrEqual(6)
      expect(sulking(d, [0, 1, 2, 3, 4]).length, `soirée ${k}`).toBeGreaterThan(0)
      expect(new Set(d.guests).size).toBe(SEATS); expect(new Set(d.wishes.map((w) => w.text)).size).toBe(SEATS)
      for (const w of d.wishes) expect(w.text).not.toContain('{')
      seen.add(d.guests.join())
      if (k % 2) {
        const bad = [[0, 1, 2, 3, 4], [4, 0, 3, 1, 2], [2, 4, 1, 0, 3], [1, 3, 0, 4, 2]].find((p) => sulking(d, p).length)!
        expect(seatDinner(s, bad)).toMatchObject({ ok: false, upset: sulking(d, bad) }); expect(dinnerNow(s)).toBe(d)
      }
      expect(seatDinner(s, good[0])).toMatchObject({ ok: true, first: k < STARS.length })
      expect([s.gems - gems, tableWait(s), seatDinner(s, good[0])]).toEqual([k % 2 ? DINNER_GEMS.later : DINNER_GEMS.first, DINNER_REST, null])
      s.totalDays += DINNER_REST
    }
    expect(dinnerCount(s)).toBe(STARS.length); expect(seen.size).toBeGreaterThan(55)
  })
  it('monter le camp : chaque pré a une seule solution, et chaque camp juste ajoute un couplet', () => {
    for (const v of VERSES) {
      expect(files.has(`/public/art/${v.img}.png`), v.img).toBe(true)
      for (const t of [v.by, v.tale, ...v.lines]) expect(t).not.toMatch(/['"]/)
      for (const l of v.lines) expect(l.length, l).toBeLessThanOrEqual(40)
      expect(v.tale.length, v.tale).toBeLessThanOrEqual(125)
    }
    expect(touching(5, [0, 6])).toEqual([0, 6]); expect(touching(5, [4, 5])).toEqual([]) // un coin touche, le bord opposé non
    const s = newGame(), lot = Object.values(s.lots)[0]
    s.totalDays = 9
    expect(pitchCamp(s, campSolutions(campNow(s))[0])).toBeNull() // pas de camping
    lot.building = 'camping'; lot.buildLeft = 0
    const seen = new Set<string>()
    for (let k = 0; k < 40; k++) {
      const camp = campNow(s), all = campSolutions(camp, 3), gems = s.gems
      expect(all.length, `camp ${k}`).toBe(1); expect(camp.size).toBe(k < SMALL_CAMPS ? 5 : 6)
      seen.add(camp.lamps.join())
      expect([pitchCamp(s, []), pitchCamp(s, all[0].slice(1)), pitchCamp(s, [...all[0], all[0][0]])]).toEqual([null, null, null])
      expect(pitchCamp(s, [...all[0]].reverse())).toEqual({ gems: CAMP_GEMS, verse: VERSES[k] ?? null })
      expect([s.gems - gems, campWait(s), campsDone(s)]).toEqual([CAMP_GEMS, CAMP_REST, k + 1])
      s.totalDays += CAMP_REST
    }
    expect(seen.size).toBeGreaterThan(35)
  })
  it('les coffres du Bellevue : les essais restent dans la partie, et un bon raisonnement suffit presque toujours', () => {
    expect(CODES.length).toBe(360)
    expect(compare([0, 1, 2, 3], [0, 2, 1, 5])).toEqual({ here: 1, else: 2 })
    expect(new Set(SAFES.map((x) => x.room)).size).toBe(SAFES.length)
    for (const x of SAFES) { expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true); expect(x.text.length, x.text).toBeLessThanOrEqual(125); for (const t of [x.item, x.text]) expect(t).not.toMatch(/['"]/) }
    for (const x of SIGNS) expect(files.has(`/public/art/ui/${x.img}.png`), x.img).toBe(true)
    const s = newGame(), lot = Object.values(s.lots)[0], codes = new Set<string>()
    s.totalDays = 9
    expect(trySafe(s, codeNow(s))).toBeNull() // pas d'hôtel
    lot.building = 'hebergement'; lot.buildLeft = 0
    expect([trySafe(s, [0, 0, 1, 2]), trySafe(s, [0, 1, 2])]).toEqual([null, null])
    let fast = 0
    for (let k = 0; k < 60; k++) {
      const code = codeNow(s), gems = s.gems
      codes.add(code.join())
      let left = CODES, r: ReturnType<typeof trySafe> = null
      for (let n = 0; n < 12 && !r?.open; n++) { // qui ne joue que des combinaisons encore possibles
        const g = left[Math.floor(left.length / 2)]
        r = trySafe(s, g)!
        if (!r.open) { expect(guesses(s).at(-1)).toEqual(g); expect(trySafe(s, g)).toBeNull(); const seen = compare(code, g); left = left.filter((c) => c !== g && compare(c, g).here === seen.here && compare(c, g).else === seen.else) }
      }
      expect(r!.tries).toBeLessThanOrEqual(8); expect(r!.first).toBe(k < SAFES.length)
      if (r!.tries <= SAFE_FAST) fast++
      expect([s.gems - gems, guesses(s), safeWait(s), safesOpened(s)]).toEqual([r!.tries <= SAFE_FAST ? SAFE_GEMS.fast : SAFE_GEMS.slow, [], SAFE_REST, k + 1])
      s.totalDays += SAFE_REST
    }
    expect(codes.size).toBe(60); expect(fast).toBeGreaterThan(30)
    s.content.counters['coffre-e0'] = 9999 // une sauvegarde abîmée ne bloque rien
    expect(guesses(s)).toEqual([]); expect(codeNow(s).length).toBe(DIALS)
  })
  it('les casiers d’Ondine : six paires bien mélangées, et une bonne mémoire tient dans le nombre de coups', () => {
    for (const x of [...BELONGINGS, ...WHISPERS]) expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true)
    for (const x of WHISPERS) { expect(x.text.length, x.text).toBeLessThanOrEqual(125); for (const t of [x.by, x.text]) expect(t).not.toMatch(/['"]/) }
    const rnd = seeded(4), boards = new Set<string>()
    let calm = 0
    for (let k = 0; k < 400; k++) { // qui retient tout ce qui a été ouvert
      const b = shuffleLockers(rnd), seen = new Map<number, number>(), left = new Set(b.map((_, i) => i))
      expect(b.length).toBe(PAIRS * 2); for (const x of b) expect(b.filter((y) => y === x).length).toBe(2)
      boards.add(b.join())
      let turns = 0
      while (left.size) {
        turns++
        const known = [...left].filter((i) => [...seen].some(([j, v]) => j !== i && left.has(j) && v === b[i] && seen.has(i)))
        const a = known[0] ?? [...left].find((i) => !seen.has(i))!
        seen.set(a, b[a])
        const c = [...left].find((i) => i !== a && seen.has(i) && b[i] === b[a]) ?? [...left].find((i) => i !== a && !seen.has(i))!
        seen.set(c, b[c])
        if (b[a] === b[c]) { left.delete(a); left.delete(c) }
      }
      if (turns <= LOCKER_CALM) calm++
    }
    expect(boards.size).toBe(400); expect(calm).toBeGreaterThan(300)
    const s = newGame(), lot = Object.values(s.lots)[0], gems = s.gems
    s.totalDays = 9
    expect(sortLockers(s, 8)).toBeNull() // pas de spa
    lot.building = 'spa'; lot.buildLeft = 0
    expect([sortLockers(s, PAIRS - 1), sortLockers(s, NaN)]).toEqual([null, null])
    expect(sortLockers(s, LOCKER_CALM)).toEqual({ gems: LOCKER_GEMS.calm, turns: LOCKER_CALM, whisper: WHISPERS[0] })
    expect([lockerWait(s), sortLockers(s, 8)]).toEqual([LOCKER_REST, null])
    s.totalDays += LOCKER_REST
    expect(sortLockers(s, 30)).toMatchObject({ gems: LOCKER_GEMS.later, whisper: WHISPERS[1] })
    expect([lockersDone(s), s.gems - gems]).toEqual([2, LOCKER_GEMS.calm + LOCKER_GEMS.later])
  })
  it('les panneaux de Nestor : chaque réglage se résout en exactement le nombre de gestes annoncé', () => {
    for (const x of STORED) { expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true); expect(x.text.length, x.text).toBeLessThanOrEqual(125); for (const t of [x.title, x.text]) expect(t).not.toMatch(/['"]/) }
    expect(swing(Array(PANELS).fill(true), 0)).toEqual([false, false, true, false, true, true, true, true, true])
    const s = newGame(), lot = Object.values(s.lots)[0], seen = new Set<string>()
    s.totalDays = 9
    expect(lightPanels(s, solvePanels(panelsNow(s).lit))).toBeNull() // pas de centrale
    lot.building = 'solaire'; lot.buildLeft = 0
    for (let k = 0; k < 40; k++) {
      const { lit, best } = panelsNow(s), picks = solvePanels(lit), gems = s.gems
      seen.add(lit.join())
      expect(picks.length, `réglage ${k}`).toBe(best)
      expect(lightPanels(s, picks.slice(1))).toBeNull()
      const moves = k % 2 ? [...Array(PANEL_SPARE + 2).fill(4), ...picks] : picks // deux fois le même panneau ne change rien
      expect(lightPanels(s, moves)).toEqual({ gems: k % 2 ? PANEL_GEMS.later : PANEL_GEMS.neat, stored: STORED[k] ?? null, moves: moves.length, best })
      expect([s.gems - gems, panelWait(s), panelsDone(s)]).toEqual([k % 2 ? PANEL_GEMS.later : PANEL_GEMS.neat, PANEL_REST, k + 1])
      s.totalDays += PANEL_REST
    }
    expect(seen.size).toBeGreaterThan(30)
  })
  it('la table bancale : un seul partage possible, et chaque table à plat laisse lire une inscription', () => {
    for (const x of [...DISHES, ...CARVED]) expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true)
    for (const x of CARVED) { expect(x.words.length, x.words).toBeLessThanOrEqual(32); expect(x.tale.length, x.tale).toBeLessThanOrEqual(125); for (const t of [x.words, x.tale]) expect(t).not.toMatch(/['"]/) }
    const s = newGame(), lot = Object.values(s.lots)[0], seen = new Set<string>()
    s.totalDays = 9
    expect(setTable(s, balances(loadNow(s))[0])).toBeNull() // pas d'aire de pique-nique
    lot.building = 'piquenique'; lot.buildLeft = 0
    for (let k = 0; k < 40; k++) {
      const load = loadNow(s), all = balances(load), gems = s.gems
      expect(all.length, `table ${k}`).toBe(1); expect(load.length).toBe(k < 4 ? 6 : k < 8 ? 7 : 8)
      expect(new Set(load.map((x) => x.dish)).size).toBe(load.length); expect(new Set(load.map((x) => x.kilos)).size).toBe(load.length)
      seen.add(JSON.stringify(load))
      expect([setTable(s, []), setTable(s, all[0].slice(1))]).toEqual([null, null])
      const other = load.map((_, i) => i).filter((i) => !all[0].includes(i)) // le même partage, retourné
      expect(setTable(s, k % 2 ? other : all[0])).toEqual({ gems: TILT_GEMS, carved: CARVED[k] ?? null })
      expect([s.gems - gems, tiltWait(s), tablesSet(s)]).toEqual([TILT_GEMS, TILT_REST, k + 1])
      s.totalDays += TILT_REST
    }
    expect(seen.size).toBe(40)
  })
  it('les dossiers mélangés : trente-six mots, jamais dans l’indice ni déjà dans l’ordre', () => {
    expect(WORDS.length % FILE_SIZE).toBe(0); expect(new Set(WORDS.map((x) => plain(x.word))).size).toBe(WORDS.length)
    for (const x of WORDS) {
      const w = plain(x.word)
      expect(w, x.word).toMatch(/^[A-Z]{5,11}$/); expect(plain(x.clue + x.note), x.word).not.toContain(w)
      expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true)
      expect(x.clue.length, x.clue).toBeLessThanOrEqual(95); expect(x.note.length, x.note).toBeLessThanOrEqual(60)
      for (const t of [x.clue, x.note]) expect(t).not.toMatch(/['"]/)
      for (const salt of [0, 1, 12]) { const j = jumble(x.word, salt); expect(j.join('')).not.toBe(w); expect([...j].sort()).toEqual([...w].sort()) }
      expect(WORDS.some((y) => y !== x && [...plain(y.word)].sort().join() === [...w].sort().join())).toBe(false)
    }
    const s = newGame(), lot = Object.values(s.lots)[0], right = () => fileNow(s).map((x) => plain(x.word)), gems = s.gems
    s.totalDays = 9
    expect(closeFile(s, right(), false)).toBeNull() // pas de bureau
    lot.building = 'bureau'; lot.buildLeft = 0
    expect(closeFile(s, [...right()].reverse(), false)).toBeNull()
    for (let k = 0; k <= FILES; k++) {
      expect(closeFile(s, right(), k === 1)).toMatchObject({ first: k < FILES, gems: k === 1 ? FILE_GEMS.helped : FILE_GEMS.alone })
      expect([fileWait(s), closeFile(s, right(), false), wordsKnown(s)]).toEqual([FILE_REST, null, Math.min(WORDS.length, (k + 1) * FILE_SIZE)])
      s.totalDays += FILE_REST
    }
    expect(s.gems - gems).toBe(FILE_GEMS.alone * FILES + FILE_GEMS.helped)
  })
  it('les casse-tête sont réunis dans l’onglet Vie, chacun avec son bâtiment, son attente et sa collection', () => {
    const s = newGame()
    s.totalDays = 20
    expect([puzzlesHere(s), puzzlesFull(s)]).toEqual([[], 0])
    Object.values(s.lots).slice(0, PUZZLES.length).forEach((l, i) => { l.building = PUZZLES[i].at; l.buildLeft = 0 })
    expect(puzzlesHere(s).map((p) => p.at)).toEqual(PUZZLES.map((p) => p.at))
    for (const p of PUZZLES) {
      const day = INVITES[p.at]!.day
      expect(p.wait(s), p.name).toBe(0)
      s.content.counters[day] = s.totalDays
      expect(p.wait(s), p.name).toBeGreaterThanOrEqual(3)
      delete s.content.counters[day]
      expect(p.text.length, p.text).toBeLessThanOrEqual(45); expect(p.done(s)).toBe(0); expect(p.total).toBeGreaterThanOrEqual(12)
    }
    for (const k of ['camp-nb', 'coffre-nb', 'casier-nb', 'panneau-nb', 'bancale-nb', 'dossier-nb']) s.content.counters[k] = 12
    expect(puzzlesFull(s)).toBe(6)
  })
  it('le puzzle en bois : un morceau par collection terminée, un matin chacun, puis le tableau entier', () => {
    expect(WOOD.map((x) => x.at).sort()).toEqual(PUZZLES.map((p) => p.at).sort()) // tout nouveau casse-tête doit avoir son morceau
    for (const x of WOOD) { expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true); expect(x.text.length, x.text).toBeLessThanOrEqual(190); for (const t of [x.text, x.shows]) expect(t).not.toMatch(/['"]/) }
    const s = newGame(), gems = s.gems
    s.news.length = 0
    offerPiece(s)
    expect(s.news).toEqual([])
    for (const k of ['camp-nb', 'coffre-nb', 'casier-nb', 'panneau-nb', 'bancale-nb', 'dossier-nb']) s.content.counters[k] = 12
    for (let i = 0; i < 9; i++) offerPiece(s)
    expect([s.news.length, piecesGot(s), wholeSeen(s)]).toEqual([6, 6, false])
    CRAVINGS.forEach((_, i) => { s.content.counters['parfum-carte:' + i] = 1 })
    for (const x of STARS) s.content.counters['table-soir:' + x.id] = 1
    for (let i = 0; i < 9; i++) offerPiece(s)
    expect([s.news.length, s.news.at(-1)!.title, wholeSeen(s)]).toEqual([9, WHOLE.title, true])
    expect(s.gems - gems).toBe(WOOD.length * PIECE_GEMS + WHOLE_GEMS)
  })
  it('le parfum du mois : chaque envie a une solution, jamais évidente, et le parfum réussi reste à la carte', () => {
    const all = LAYERS[0].list.flatMap((_, a) => LAYERS[1].list.flatMap((_, b) => LAYERS[2].list.map((_, c) => [a, b, c])))
    const best = (x: (typeof CRAVINGS)[number]) => all.filter((p) => { const r = taste(x, p); return !r.missing.length && !r.upset })
    for (const x of CRAVINGS) {
      const n = best(x).length
      expect(n, x.who).toBeGreaterThanOrEqual(1); expect(n, x.who).toBeLessThanOrEqual(30) // sur 125
      expect(x.want).not.toContain(x.never); expect(new Set(x.want).size).toBe(3)
      expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true)
      expect(x.say.length, x.say).toBeLessThanOrEqual(115); expect(x.happy.length, x.happy).toBeLessThanOrEqual(125)
      for (const t of [x.say, x.happy, x.cone, ...LUIGI_NO]) expect(t).not.toMatch(/['"]/)
    }
    const s = newGame(), lot = Object.values(s.lots)[0]
    s.totalDays = 9
    expect(serveFlavor(s, [0, 0, 0])).toBeNull() // pas de glacier
    lot.building = 'glacier'; lot.buildLeft = 0
    const first = craving(s), bad = all.find((p) => taste(first, p).upset)!, gems = s.gems
    const r = serveFlavor(s, bad)!
    expect(r).toMatchObject({ yes: false, gems: FLAVOR_GEMS.no }); expect(r.note).toContain(`trop ${first.never}`)
    expect([flavorWait(s), serveFlavor(s, [0, 0, 0]), menuCount(s), s.gems - gems]).toEqual([FLAVOR_REST, null, 0, FLAVOR_GEMS.no])
    for (let k = 0; k < CRAVINGS.length; k++) { s.totalDays += FLAVOR_REST; expect(serveFlavor(s, best(craving(s))[0])).toMatchObject({ yes: true, first: true }) }
    expect(menuCount(s)).toBe(CRAVINGS.length)
    s.totalDays += FLAVOR_REST
    expect(serveFlavor(s, best(craving(s))[0])).toMatchObject({ yes: true, first: false })
  })
  it('ceux d’avant reviennent voir leur terrain, un par un, une fois le bâtiment ouvert', () => {
    for (const w of ['alpes', 'canyon', 'ile'] as const) { expect(PLACES_AGAIN[w]).toHaveLength(PLACES[w].length); for (const t of PLACES_AGAIN[w]) { expect(t.length, t).toBeLessThanOrEqual(175); expect(t).not.toMatch(/['"]/) } }
    expect(new Set(Object.values(PLACES_AGAIN).flat()).size).toBe(54)
    const s = newGame(), free = LOTS.filter((l) => !l.initial), days: number[] = []
    s.totalDays = 10; visitPlace(s)
    expect([placesVisited(s), groundOf(s, 'snack')]).toEqual([0, null])
    ;(['snack', 'atelier', 'photo', 'airbag'] as const).forEach((id, i) => { Object.assign(s.lots[free[i].id], { owned: true, building: id, buildLeft: 0 }) })
    expect(groundOf(s, 'snack')).toMatchObject({ name: PLACES.alpes[0][0], visit: null })
    for (; s.totalDays < 60; s.totalDays++) { const n = placesVisited(s); visitPlace(s); if (placesVisited(s) > n) days.push(s.totalDays) }
    expect(days).toHaveLength(3) // rien pour l'airbag, sans porte
    expect(days.every((d, i) => i ? d - days[i - 1] >= VISIT_REST : d >= 16)).toBe(true)
    expect(groundOf(s, 'snack')!.visit).toBe(PLACES_AGAIN.alpes[0])
    const g = groundOf(s, 'snack')!
    expect([1, 2].map((d) => groundWord(g, d))).toEqual([g.story, g.visit])
    expect(groundWord({ story: g.story, visit: null }, 2)).toBe(g.story)
  })
  it('chaque gérant a le sien', () => {
    for (const id of Object.keys(STAFF)) expect(files.has(`/public/art/gerants/${id}.png`), id).toBe(true)
    for (const f of FORMATS) { expect(files.has(`/public/art/${podiumImg(f.id)}.png`), f.id).toBe(true); expect(PODIUM_NOTES[f.id], f.id).toBeTruthy() }
    for (const t of SEASON_THEMES) expect(files.has(`/public/art/histoires/an-${t.id}.png`), t.id).toBe(true)
    for (const w of ['alpes', 'canyon', 'ile']) expect(files.has(`/public/art/histoires/podium-classique-${w}.png`), w).toBe(true)
    for (const k of Object.keys(CONTRACTS)) expect(files.has(`/public/art/partenaires/${k}.png`), k).toBe(true)
  })
})

describe('scènes peintes', () => {
  it('chaque événement du jour et chaque décision a la sienne', () => {
    for (const e of DAY_EVENTS) expect(files.has(`/public/art/histoires/${e.scene}.png`), e.id).toBe(true)
    for (const d of DILEMMAS) expect(/^(histoires|portraits|voyages)\//.test(d.img), d.id).toBe(true)
  })
})

describe('dédicaces', () => {
  it('chaque coureur a son portrait et son mot, sous 110 caractères', () => {
    expect(AUTOGRAPHS.map((a) => a.name)).toEqual(PROS.map((p) => p.name))
    for (const a of AUTOGRAPHS) {
      expect(files.has(`/public/art/coureurs/${a.id}.png`), a.id).toBe(true)
      expect(a.note.length, a.id).toBeLessThanOrEqual(110)
    }
  })
  it('une carte par coureur, puis on compte ses podiums', () => {
    const s = newGame()
    const gems = s.gems
    signPodium(s, ['Noa Lambert', 'Inès Caron', 'Une star du parc'])
    expect(s.gems - gems).toBe(2 * SIGN_GEMS)
    expect(s.news.length).toBe(1)
    signPodium(s, ['Noa Lambert', 'Inès Caron', 'Noa Lambert'])
    expect(s.gems - gems).toBe(2 * SIGN_GEMS)
    expect(s.news.length).toBe(1)
    expect(signed(s, 'noa')).toBe(3)
    expect(autographs(s).length).toBe(2)
    s.content.counters['dedicace:noa'] = NaN
    expect(signed(s, 'noa')).toBe(0)
  })
  it('chaque coureur monte sur le podium d’au moins un format', () => {
    const seen = new Set<string>()
    for (const f of FORMATS) for (let i = 0; i < 300; i++) runRace(f.id).slice(0, 3).forEach((p) => seen.add(p.name))
    expect(PROS.filter((p) => !seen.has(p.name)).map((p) => p.name)).toEqual([])
  })
})

describe('carnet nature', () => {
  it('chaque animal a son dessin, chaque montagne ses 12 espèces dont une de pluie', () => {
    for (const { animals, spots } of Object.values(FAUNA)) {
      expect(animals.length).toBe(12)
      expect(animals.filter((a) => a.rain).length).toBe(1)
      expect(spots.length).toBeGreaterThanOrEqual(8)
      for (const a of animals) expect(files.has(`/public/art/animaux/${a.id}.png`), a.id).toBe(true)
    }
  })
  it('les cachettes sont sur la carte, loin des terrains et des pistes', () => {
    for (const p of FAUNA.alpes.spots) {
      expect(p.x > MAP.x + 40 && p.x < MAP.x + MAP.w - 40 && p.y > MAP.y + 40 && p.y < MAP.y + MAP.h - 40, p.hint).toBe(true)
      for (const l of LOTS) expect(Math.abs(l.x - p.x) > 60 || l.y < p.y - 30 || l.y > p.y + 95, `${p.hint} / ${l.id}`).toBe(true)
      for (const t of PISTES) for (const q of t.path) expect(Math.hypot(q.x - p.x, q.y - p.y), `${p.hint} / ${t.id}`).toBeGreaterThan(20)
    }
  })
  it('aucun arbre des saisons ne cache un animal', () => {
    for (const w of Object.keys(FAUNA) as (keyof typeof FAUNA)[])
      for (const p of FAUNA[w].spots) for (const [x, y] of places[w].arbres) expect(Math.abs(x - p.x) > 30 || y < p.y || y > p.y + 75, `${w}, ${p.hint}`).toBe(true)
  })
  it('une photo par jour, d’abord les espèces inconnues, puis tout le carnet', () => {
    const s = newGame()
    expect(sighting(s)).toBeNull()
    s.xp = 5000
    s.weather = 'soleil'
    const gems = s.gems
    for (let d = 1; d <= 11; d++) {
      s.totalDays = d
      const { animal, spot } = sighting(s)!
      expect(animal.rain).toBeFalsy()
      expect(snapAnimal(s, spot.x + 200, spot.y, 20)).toBeNull()
      expect(snapAnimal(s, spot.x, spot.y - 14, 20)!.first).toBe(true)
      expect(sighting(s)).toBeNull()
      expect(snapAnimal(s, spot.x, spot.y - 14, 20)).toBeNull()
      expect(photoToday(s)).toBe(animal)
    }
    expect(species(s).length).toBe(11)
    s.totalDays = 12
    s.weather = 'pluie'
    const rainy = sighting(s)!
    expect(rainy.animal.rain).toBe(true)
    snapAnimal(s, rainy.spot.x, rainy.spot.y, 20)
    expect(s.gems - gems).toBe(12 * PHOTO_GEMS)
    s.totalDays = 13
    const again = sighting(s)!
    expect(snapAnimal(s, again.spot.x, again.spot.y, 20)).toMatchObject({ first: false, gems: AGAIN_GEMS })
  })
  it('chaque animal a son histoire en quatre photos, et le carnet finit par toutes les raconter', () => {
    const everyone = Object.values(FAUNA).flatMap((f) => f.animals)
    expect(Object.keys(ANIMAL_TALES).sort()).toEqual(everyone.map((x) => x.id).sort())
    const texts = Object.values(ANIMAL_TALES).flat()
    expect(new Set(texts).size).toBe(texts.length)
    for (const x of texts) { expect(x.length, x).toBeLessThanOrEqual(150); expect(x).not.toMatch(/['"]/) }
    const s = newGame(), said = new Set<string>()
    s.xp = 5000
    const gems = s.gems, all = FAUNA.alpes.animals
    for (let d = 1; d <= all.length * TALE_PHOTOS; d++) {
      s.totalDays = d
      s.weather = d % 12 ? 'soleil' : 'pluie'
      const { spot } = sighting(s)!, p = snapAnimal(s, spot.x, spot.y - 14, 20)!
      expect(said.has(p.text), p.text).toBe(false)
      said.add(p.text)
    }
    expect([talesDone(s), said.size]).toEqual([12, 48])
    expect(s.gems - gems).toBe(12 * (PHOTO_GEMS + 2 * AGAIN_GEMS + TALE_GEMS))
    s.totalDays++
    expect(sighting(s)).not.toBeNull()
  })
  it('on explique une seule fois', () => {
    const s = newGame()
    s.xp = 5000
    announceAnimal(s)
    announceAnimal(s)
    expect(s.news.length).toBe(1)
  })
})

describe('les enquêtes', () => {
  const start = () => { const s = newGame(); s.xp = 1e6; s.totalDays = 10; tickMystery(s); return s }
  it('chaque affaire a quatre suspects, trois indices et un seul coupable possible', () => {
    const every = [...CASES, ...LOCAL_CASES.canyon, ...LOCAL_CASES.ile]
    expect(CASES).toHaveLength(24)
    expect(new Set(every.map((c) => c.id)).size).toBe(every.length)
    for (const c of every) {
      expect(new Set(c.out).size, c.id).toBe(3)
      expect(new Set(c.suspects.map((x) => x.name)).size).toBe(4)
      expect(files.has(`/public/art/${c.img}.png`), c.img).toBe(true)
      for (const t of [...c.clues, ...c.suspects.map((x) => x.trait)]) expect(t.length, t).toBeLessThanOrEqual(90)
      for (const t of [c.ask, c.truth]) expect(t.length, t).toBeLessThanOrEqual(170)
    }
    for (const c of CASES) expect([...lineUp(c)].sort()).toEqual([0, 1, 2, 3])
    const at = CASES.map((c) => lineUp(c).indexOf(culprit(c)))
    for (const i of [0, 1, 2, 3]) expect(at.filter((x) => x === i).length, `place ${i} : ${at}`).toBeGreaterThan(2) // aucune place ne trahit le coupable
  })
  it('un indice par jour, une seule accusation, et moins de gemmes quand on attend', () => {
    const s = start(), gems = s.gems
    expect(openCase(s)).toMatchObject({ clues: 1, gems: MYSTERY_GEMS[0] })
    s.totalDays++
    expect(openCase(s)).toMatchObject({ clues: 2, gems: MYSTERY_GEMS[1] })
    expect(accuse(s, 9)).toBeNull()
    expect(accuse(s, culprit(CASES[0]))).toMatchObject({ right: true, gems: MYSTERY_GEMS[1] })
    expect([s.gems - gems, casesSolved(s), casesClosed(s), openCase(s), accuse(s, 0)]).toEqual([MYSTERY_GEMS[1], 1, 1, null, null])
    tickMystery(s)
    expect(openCase(s)).toBeNull() // quelques jours de calme
    s.totalDays += MYSTERY_REST
    tickMystery(s)
    expect(openCase(s)!.file).toBe(CASES[1])
    expect(accuse(s, CASES[1].out[0])).toMatchObject({ right: false, gems: 1 })
    expect(casesSolved(s)).toBe(1)
  })
  it('une affaire oubliée se dénoue toute seule, et la dernière ne recommence pas', () => {
    const s = start()
    for (let d = 0; d < MYSTERY_DAYS; d++) { s.totalDays++; tickMystery(s) }
    expect(HEADLINES.CASE_CLOSED).toContain(s.news.at(-1)!.title)
    expect([openCase(s), casesClosed(s), casesSolved(s)]).toEqual([null, 1, 0])
    for (let d = 0; d < 300; d++) { s.totalDays++; tickMystery(s) }
    expect([openCase(s), casesClosed(s)]).toEqual([null, CASES.length])
  })
})

describe('après l’enquête', () => {
  const start = () => { const s = newGame(); s.xp = 1e6; s.totalDays = 10; tickMystery(s); return s }
  const page = ALBUM.find((p) => p.id === 'enquetes')!
  it('l’affaire résolue entre dans l’album avec le nombre d’indices, et le parc en parle trois jours', () => {
    const s = start()
    expect(pageCount(s, page)).toBe(0)
    expect(caseTalk(s)).toHaveLength(CASE_TALK.length)
    expect(caseTalk(s)[0]).toContain(CASES[0].title)
    s.totalDays++
    accuse(s, culprit(CASES[0]))
    expect(pageCount(s, page)).toBe(1)
    expect(caseBack(s, 0)).toContain('deux indices')
    expect(lastCase(s)).toEqual({ file: CASES[0], solved: true })
    expect(caseTalk(s)[0]).toBe(SOLVED_TALK[0].replace('{x}', CASES[0].title))
    expect(nickname(s)).toBe(NICKNAMES[0])
    s.totalDays += 3
    expect([lastCase(s), caseTalk(s)]).toEqual([null, []])
  })
  it('une affaire manquée se range aussi, sans surnom', () => {
    const s = start()
    accuse(s, CASES[0].out[0])
    expect([pageCount(s, page), nickname(s), lastCase(s)!.solved]).toEqual([1, null, false])
    expect(caseBack(s, 0)).toBe(CASES[0].truth)
    expect(caseTalk(s)).toHaveLength(MISSED_TALK.length)
  })
  it('les surnoms sont tous à portée', () => {
    expect(NICKNAMES.at(-1)!.at).toBeLessThanOrEqual(CASES.length)
  })
})

describe('l’accueil des stars', () => {
  const day = (id = 'star1') => { const s = newGame(); s.totalDays = 12; s.starToday = id; return s }
  it('chaque star a quatre scènes à elle, et la bonne idée ne se voit pas à sa longueur', () => {
    expect(Object.keys(HOSTING).sort()).toEqual(STARS.map((x) => x.id).sort())
    for (const w of ['canyon', 'ile'] as const) for (const x of STARS) expect(scenesHere(w, x.id), x.name).toHaveLength(2)
    expect(scenesHere('alpes', 'star1')).toEqual([])
    const scenes = [...Object.values(HOSTING).flatMap((h) => h.scenes), ...STARS.flatMap((x) => [...scenesHere('canyon', x.id), ...scenesHere('ile', x.id)])]
    expect(new Set(scenes.flatMap((x) => [x.ask, x.yes, x.no])).size).toBe(scenes.length * 3)
    for (const x of scenes) {
      expect(new Set(x.picks).size).toBe(3)
      for (const p of x.picks) expect(p.length, p).toBeLessThanOrEqual(46)
      expect(x.ask + x.picks + x.yes + x.no, x.ask).not.toMatch(/['"]|sapin|neige|vache|mouette|forêt/)
    }
    const longest = scenes.filter((x) => x.picks[0].length >= Math.max(...x.picks.map((p) => p.length))).length
    expect(longest / scenes.length).toBeLessThan(0.6)
  })
  it('deux attentions par visite, une amitié la première fois, et d’autres scènes à la visite suivante', () => {
    const s = day(), gems = s.gems, asked: string[] = []
    for (let i = 0; i < HOST_TURNS; i++) { asked.push(hosting(s)!.scene!.ask); expect(host(s, 0)!.right).toBe(true) }
    expect([s.gems - gems, isFriend(s, 'star1'), friends(s), hosting(s)!.scene]).toEqual([HOST_TURNS * HOST_GEMS, true, 1, null])
    expect(host(s, 0)).toBeNull()
    expect(s.content.journal[0].text).toBe(HOSTING.star1.friend)
    s.totalDays += 9
    for (let i = 0; i < HOST_TURNS; i++) { asked.push(hosting(s)!.scene!.ask); expect(host(s, 0)!.friend).toBeNull() }
    expect(new Set(asked).size).toBe(4)
    expect(friends(s)).toBe(1)
  })
  it('une maladresse ne coûte rien, mais l’amitié attendra ; sans star, pas d’accueil', () => {
    const s = day('star8'), gems = s.gems
    expect(host(s, 2)).toMatchObject({ right: false, gems: 0, last: false })
    expect(host(s, 0)).toMatchObject({ right: true, last: true, friend: null })
    expect([s.gems - gems, isFriend(s, 'star8')]).toEqual([HOST_GEMS, false])
    s.starToday = null
    expect([hosting(s), host(s, 0)]).toEqual([null, null])
  })
  it('la bonne idée passe par les trois places', () => {
    const at = STARS.flatMap((x) => [12, 13, 14, 15].map((d) => { const s = day(x.id); s.totalDays = d; return hosting(s)!.order.indexOf(0) }))
    for (const i of [0, 1, 2]) expect(at.filter((x) => x === i).length).toBeGreaterThan(9)
  })
})

describe('en rythme, au pumptrack', () => {
  const all = Array.from({ length: HOLLOWS }, (_, i) => i + 1)
  it('on pousse dans les creux, ni avant ni après, et un tour compte avec cinq creux sur six', () => {
    expect(heightAt(3)).toBeCloseTo(0)
    expect(heightAt(3.5)).toBeCloseTo(1)
    for (const n of all) {
      expect(push(n + REACH - 0.01, false)).toEqual({ n, say: 'bien' })
      expect(push(n - 0.4, false)).toEqual({ n, say: 'tot' })
      expect(push(n + 0.4, false)).toEqual({ n, say: 'tard' })
    }
    expect([push(0.2, false), push(HOLLOWS + 0.6, false)]).toEqual([null, null])
    expect(goodLaps(all)).toEqual([true, true, true])
    expect(goodLaps(all.slice(0, LAP_NEED))).toEqual([true, false, false])
    expect(goodLaps([1, 1, 1, 1, 1, 1])).toEqual([false, false, false])
    expect(HOLLOWS).toBe(LAPS * BUMPS)
  })
  it('une partie dure moins d’une demi-minute, et la version corsée va plus vite', () => {
    const time = (hard: boolean) => { let x = FROM, t = 0; while (x < TO) { x += speedAt(x, hard) / 60; t += 1 / 60 } return t }
    expect(time(false)).toBeLessThan(30)
    expect(time(true)).toBeLessThan(time(false) * 0.8)
  })
  it('la série continue d’un jour à l’autre, un creux raté la coupe, et Capucine relance à chaque défaite', () => {
    const s = newGame(), gems = s.gems
    expect(addStreak(s, all, HOLLOWS)).toMatchObject({ now: 18, best: 18, record: true, beaten: CAPUCINE[0] })
    expect(addStreak(s, all, HOLLOWS)).toMatchObject({ now: 36, best: 36, beaten: CAPUCINE[1] })
    expect(addStreak(s, all.filter((n) => n !== 4), HOLLOWS)).toMatchObject({ now: 14, best: 39, beaten: CAPUCINE[2] })
    expect(addStreak(s, [], HOLLOWS)).toMatchObject({ now: 0, best: 39, record: false, beaten: null })
    expect([streak(s), bestStreak(s), nextDare(s), s.gems - gems]).toEqual([0, 39, CAPUCINE[3], 11])
    for (let d = 0; d < 12; d++) addStreak(s, all, HOLLOWS)
    expect(nextDare(s)).toBeNull()
  })
  it('une fois par jour, seulement avec un pumptrack', () => {
    const s = newGame()
    expect(finishPump(s, all)).toBeNull()
    Object.values(s.lots)[0].building = 'pumptrack'; Object.values(s.lots)[0].buildLeft = 0
    expect(gamesToday(s).find((g) => g.id === 'pumptrack')).toMatchObject({ done: false })
    expect(finishPump(s, all)).toMatchObject({ good: 3, gems: 3 })
    expect([pumpLaps(s), pumpDone(s), finishPump(s, all)]).toEqual([3, true, null])
    expect(new Set([...PUMPED.flat(), ...PUMPERS.map((x) => x.hello)]).size).toBe(PUMPED.flat().length + PUMPERS.length)
  })
})

describe('la séance du ciel', () => {
  it('chaque figure tient dans le cadre, tous ses points se relient, et la Polaire reste au bout du manche', () => {
    for (const c of ALL_SKY) {
      for (const [x, y] of figure(c)) { expect(Math.hypot(x - 0.5, y - 0.5), c.id).toBeLessThanOrEqual(0.4001); expect(Number.isFinite(x + y)).toBe(true) }
      expect(new Set(c.links.flat()).size, c.id).toBe(c.stars.length)
    }
    // l'est à gauche, le nord en haut : dans Orion, Bételgeuse est en haut à gauche et Rigel en bas à droite
    const [betelgeuse, , , , , , rigel] = figure(ALL_SKY.find((c) => c.id === 'orion')!)
    expect(betelgeuse[0]).toBeLessThan(rigel[0]); expect(betelgeuse[1]).toBeLessThan(rigel[1])
  })
  it('une étoile de passage n’est jamais collée à une autre', () => {
    for (const c of ALL_SKY) for (let day = 0; day < 40; day++) {
      const dots = skyDots(c, day)
      expect(dots.length, c.id + day).toBe(c.stars.length + FIELD)
      for (const d of dots) expect(Math.min(d.x, d.y, 1 - d.x, 1 - d.y)).toBeGreaterThan(0.04)
      for (const a of dots.filter((d) => d.at < 0)) for (const b of dots) if (a !== b) expect(Math.hypot(a.x - b.x, a.y - b.y), c.id).toBeGreaterThan(0.09)
    }
  })
  it('tous les trois jours, une constellation nouvelle, puis on recommence pour une gemme', () => {
    const s = newGame()
    expect(finishSky(s, 0)).toBeNull()
    Object.values(s.lots)[0].building = 'observatoire'; Object.values(s.lots)[0].buildLeft = 0
    expect(finishSky(s, SKY_MISS)).toMatchObject({ found: false, gems: 0 })
    expect([skyWait(s), finishSky(s, 0), tonight(s)]).toEqual([SKY_REST, null, SKY[0]])
    for (const c of SKY) { s.totalDays += SKY_REST; expect(tonight(s)).toBe(c); expect(finishSky(s, 0)).toMatchObject({ first: true, gems: 4, text: c.tale }) }
    s.totalDays += SKY_REST
    expect([skyCount(s), finishSky(s, 1)!.gems]).toEqual([SKY.length, 1])
  })
})

describe('le grand saut', () => {
  it('un tour est toujours possible, deux demandent un bon appel, et le vélo doit arriver droit', () => {
    expect([takeoff(null), takeoff(0), takeoff(0.1), takeoff(-0.1), takeoff(0.9)]).toEqual([0, 1, 1, 1, 0])
    expect(airTime(0) * SPIN).toBeGreaterThan(1 + CLEAN)
    expect(airTime(0) * SPIN).toBeLessThan(2 - CLEAN)
    expect(airTime(1) * SPIN).toBeGreaterThan(2 + CLEAN)
    expect(airTime(1) * SPIN).toBeLessThan(2.5) // jamais trois
    expect([0, 1, 2].map((turns) => landing({ push: 1, turns }).note)).toEqual([4, 7, 10])
    expect(landing({ push: 1, turns: 0.5 })).toEqual({ how: 'plat', full: 0, note: 1 })
    expect(landing({ push: 0.5, turns: 1.2 })).toEqual({ how: 'travers', full: 0, note: 3 })
  })
  it('une séance tous les trois jours, le meilleur cri compte, le record reste', () => {
    const s = newGame(), l = Object.values(s.lots)[0], leaps = [{ push: 0, turns: 0.5 }, { push: 1, turns: 2.05 }, { push: 0.4, turns: 0.95 }]
    s.totalDays = 9
    expect(finishLeaps(s, leaps)).toBeNull()
    l.building = 'airbag'; l.buildLeft = 0
    expect(leaps).toHaveLength(LEAPS)
    const gems = s.gems
    expect(finishLeaps(s, leaps)).toMatchObject({ best: 10, turns: 3, gems: 4, record: true })
    expect([s.gems - gems, leapWait(s), finishLeaps(s, leaps), leapBest(s), leapTurns(s)]).toEqual([4, LEAP_REST, null, 10, 3])
    s.totalDays += LEAP_REST
    expect(finishLeaps(s, [leaps[0]])).toMatchObject({ best: 1, gems: 0, record: false })
    expect(leapBest(s)).toBe(10)
    expect(LEAP_BOOK.map((x) => bestOf(s, x.id))).toEqual([10, 10, 1, 1, 0, 0, 0, 0, 0, 0])
    const page = ALBUM.find((p) => p.id === 'cris')!
    expect(page.items.filter((i) => page.found(s, i.key)).map((i) => i.key)).toEqual(['suzon:6', 'suzon:10'])
    expect(new Set([0, 1, 2, 3, 4].map((n) => { s.content.counters['saut-seances'] = n; return leaper(s).id })).size).toBe(5)
    s.totalDays = -4; s.content.counters['saut-jour'] = NaN
    expect([leapWait(s), !!leaper(s).hello]).toEqual([0, true])
    for (const t of LEAP_TALK.flat()) expect(t.length, t).toBeLessThanOrEqual(110)
  })
})

describe('le rappel', () => {
  it('le morceau change, fait jouer les quatre instruments et ne radote pas', () => {
    for (let day = 0; day < 400; day++) {
      const notes = song(day)
      expect(notes).toHaveLength(FIRST + ROUNDS - 1)
      expect(new Set(notes), String(day)).toEqual(new Set([0, 1, 2, 3]))
      expect(notes.some((k, i) => i > 1 && k === notes[i - 1] && k === notes[i - 2]), String(day)).toBe(false)
    }
    expect(new Set(Array.from({ length: 60 }, (_, d) => song(d * ENCORE_REST).join(''))).size).toBeGreaterThan(55)
  })
  it('un concert tous les trois jours, chaque groupe son tour, et le record reste', () => {
    const s = newGame(), l = Object.values(s.lots)[0]
    s.totalDays = 14
    expect(finishEncore(s, 3)).toBeNull()
    l.building = 'scene'; l.buildLeft = 0
    const gems = s.gems
    expect(finishEncore(s, ROUNDS)).toMatchObject({ rounds: ROUNDS, gems: 4, record: true, text: GROUPS_ON[0].won })
    expect([s.gems - gems, encoreWait(s), finishEncore(s, 2), encoreBest(s), encoreCount(s)]).toEqual([4, ENCORE_REST, null, 8, 6])
    s.totalDays += ENCORE_REST
    expect(onStage(s)).toBe(GROUPS_ON[1])
    expect(finishEncore(s, 1)).toMatchObject({ gems: 0, record: false, text: GROUPS_ON[1].gone })
    expect(encoreBest(s)).toBe(8)
    s.content.counters['rappel-jour'] = NaN
    expect(encoreWait(s)).toBe(0)
    for (const t of GROUPS_ON.flatMap((g) => [g.hello, g.gone, g.won])) expect(t.length, t).toBeLessThanOrEqual(110)
  })
})

describe('le grand rangement', () => {
  it('chaque objet a sa devinette, qui ne dit pas son nom, et tout ce qui est demandé traîne bien dans l’herbe', () => {
    expect(Object.keys(TOY_CLUES).sort()).toEqual(ALL_ITEMS.map((x) => x.id).sort())
    for (const it of ALL_ITEMS) {
      expect(TOY_CLUES[it.id].length, it.id).toBeLessThanOrEqual(70)
      expect(TOY_CLUES[it.id].toLowerCase(), it.id).not.toContain(it.name.toLowerCase().split(' ')[1])
    }
    for (let day = 0; day < 200; day++) {
      const { toys, asked } = mess(day)
      expect([toys.length, new Set(toys.map((t) => t.id)).size, new Set(asked.map((a) => a.id)).size]).toEqual([COLS * ROWS, COLS * ROWS, ASKED])
      for (const a of asked) expect(toys.some((t) => t.id === a.id)).toBe(true)
      for (const [i, a] of toys.entries()) {
        expect(Math.min(a.x, a.y, 1 - a.x, 1 - a.y), `${day} ${a.id}`).toBeGreaterThan(0.05)
        for (const b of toys.slice(i + 1)) expect(Math.hypot((a.x - b.x) * COLS, (a.y - b.y) * ROWS), `${day} ${a.id} ${b.id}`).toBeGreaterThan(0.6) // aucun n'est caché par un autre
      }
    }
  })
  it('un coffre tous les trois jours, et le record demande de tout ranger', () => {
    const s = newGame(), l = Object.values(s.lots)[0]
    s.totalDays = 8
    expect([finishTidy(s, 8, 20), outings(s)]).toEqual([null, []])
    l.building = 'parcenfants'; l.buildLeft = 0
    expect(outings(s).map((o) => [o.id, o.wait])).toEqual([['rangement', 0]])
    expect(finishTidy(s, 5, 0)).toMatchObject({ gems: 1, record: false })
    expect([tidyWait(s), finishTidy(s, 8, 20), tidyBest(s)]).toEqual([TIDY_REST, null, 0])
    expect(outings(s)[0].wait).toBe(TIDY_REST)
    s.totalDays += TIDY_REST
    expect(finishTidy(s, ASKED, 17.8)).toMatchObject({ gems: 4, record: true })
    expect([tidyBest(s), tidyCount(s)]).toEqual([17, 5 + ASKED])
    s.content.counters['rangement-jour'] = NaN
    expect(tidyWait(s)).toBe(0)
    for (const t of TIDIED.flat()) expect(t.length, t).toBeLessThanOrEqual(110)
  })
})

describe('le mur des records', () => {
  it('des records qui montent, un membre de l’équipe pour chacun, et le mur se remplit avec les meilleurs résultats', () => {
    const all = ALL_KINDS.flatMap((k) => WALL[k])
    expect(new Set(all.map((m) => m.who)).size).toBe(all.length)
    for (const k of ALL_KINDS) expect(WALL[k].map((m) => m.at)).toEqual([...new Set(WALL[k].map((m) => m.at))].sort((a, b) => a - b))
    for (const m of all) for (const t of [m.dare, m.beaten]) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame(), c = s.content.counters
    expect([wallDone(s), markName(nextMark(s, 'saut')!)]).toEqual([0, 'Gaspard'])
    c['saut-record'] = 7
    expect(fallen(s, 'saut', 0).map((m) => m.at)).toEqual([4, 6])
    expect([fallen(s, 'saut', 7), nextMark(s, 'saut')!.at]).toEqual([[], 8])
    c['saut-record'] = 10; c['rappel-record'] = ROUNDS; c['rangement-record'] = 60
    for (const x of SKY) c['ciel:' + x.id] = 1
    expect([wallDone(s), nextMark(s, 'ciel'), nextMark(s, 'rappel')]).toEqual([all.length, null, null]) // tout est atteignable
    const page = ALBUM.find((p) => p.id === 'mur')!
    expect(page.items.every((i) => page.found(s, i.key))).toBe(true)
    expect(KINDS.rappel.best(s)).toBe(8)
  })
})

describe('le colis volant', () => {
  it('chaque livraison a ses images et une demande courte, et tout toit peut être atteint depuis le câble', () => {
    const files = new Set(Object.keys(import.meta.glob('/public/art/**/*.png')))
    for (const d of DELIVERIES) {
      expect(files.has(`/public/art/${d.to}.png`), d.to).toBe(true)
      expect(ALL_ITEMS.some((x) => x.id === d.item), d.item).toBe(true)
      expect(d.ask.length, d.ask).toBeLessThanOrEqual(85)
    }
    for (let day = 0; day < 300; day++) for (const leg of round(day)) {
      const from = leg.x - (landsAt(leg, 0)) // l'endroit parfait
      expect(from, String(day)).toBeGreaterThan(20)
      expect(from).toBeLessThan(WIDE - 40)
      expect(from).toBeLessThan(leg.x) // on lâche toujours avant
      expect([dropped(leg, from), dropped(leg, from + NEAR_ENOUGH - 1), dropped(leg, from + NEAR_ENOUGH + 1), dropped(leg, null)]).toEqual(['mille', 'livre', 'rate', 'rate'])
    }
    expect(new Set([0, 1, 2].flatMap((n) => round(n * PARCEL_REST).map((l) => l.to))).size).toBe(15)
  })
  it('une tournée tous les trois jours, et le meilleur score reste', () => {
    const s = newGame(), l = Object.values(s.lots)[0]
    s.totalDays = 11
    expect(finishParcels(s, ['mille'])).toBeNull()
    l.building = 'tyrolienne'; l.buildLeft = 0
    const first = courier(s).id
    expect(finishParcels(s, Array(DROPS).fill('mille'))).toMatchObject({ points: TOP, sent: DROPS, gems: 4, record: true })
    expect([parcelWait(s), finishParcels(s, []), parcelBest(s), parcelCount(s)]).toEqual([PARCEL_REST, null, TOP, DROPS])
    expect(courier(s).id).not.toBe(first)
    s.totalDays += PARCEL_REST
    expect(finishParcels(s, ['rate', 'livre'])).toMatchObject({ points: 1, sent: 1, gems: 0, record: false })
    s.content.counters['colis-jour'] = NaN
    expect(parcelWait(s)).toBe(0)
    for (const t of POSTED.flat()) expect(t.length, t).toBeLessThanOrEqual(110)
  })
})

describe('la roue libre', () => {
  it('savoir quand appuyer porte plus loin que ne rien faire ou tout écraser, quel que soit le relief', () => {
    const run = (day: number, heavy: (b: Bike, slope: number) => boolean) => { const h = hills(day, (['alpes', 'canyon', 'ile'] as const)[day % 3]), b = start(h); while (daylight(b) > 0) step(h, b, heavy(b, slopeAt(h, b.x))); suns = b.sun; return meters(b) }
    let suns = 0, caught = 0
    for (let day = 0; day < 12; day++) {
      const idle = run(day, () => false), all = run(day, () => true), smart = run(day, (_b, slope) => slope > 0.05)
      caught += suns
      expect(idle, String(day)).toBeLessThan(700)
      expect(all).toBeLessThan(900)
      expect(smart, String(day)).toBeGreaterThan(all + 60)
      expect([idle, all, smart].every(Number.isFinite)).toBe(true)
      expect(idle).toBeGreaterThan(POSTS[0].at) // même au premier essai, une photo
    }
    expect(caught).toBeGreaterThan(6) // des soleils à portée de qui joue simplement bien
  })
  it('dix-huit photos de champions, une récompense chacune, une seule fois', () => {
    expect(POSTS.map((p) => p.id).sort()).toEqual(AUTOGRAPHS.map((a) => a.id).sort())
    POSTS.forEach((p, i) => { if (i) expect(p.at - POSTS[i - 1].at, p.id).toBeGreaterThanOrEqual(60); expect(p.say.length, p.say).toBeLessThanOrEqual(110) })
    for (const l of WHEEL_WORDS.flatMap((w) => w.lines)) expect(l.length, l).toBeLessThanOrEqual(110)
    const s = newGame(), gems = s.gems, feat = (distance: number): Feat => ({ distance, clean: 0, longest: 0, best: 0, sun: 0, over: [] })
    expect(finishWheel(s, feat(660))).toMatchObject({ record: true, gems: 3 * PASS_GEMS, dare: { won: false } })
    expect(finishWheel(s, feat(655))).toMatchObject({ record: false, gems: 0, passed: [] })
    expect(finishWheel(s, feat(NaN)).distance).toBe(0)
    expect([s.gems - gems, wheelBest(s), nextPost(s)!.id, isPassed(s, 'tom')]).toEqual([3 * PASS_GEMS, 660, 'rafa', true])
    s.news = []
    s.totalDays = 3; inviteWheel(s)
    expect(s.news).toHaveLength(0) // qui a déjà roulé n'a plus besoin d'invitation
  })
  it('dix-huit courses au coude à coude, de la plus tranquille à la plus dure', () => {
    const s = newGame(), gems = s.gems
    expect(raceNext(s)).toBeNull()
    s.content.counters['roue-descentes'] = 2
    expect(new Set(RACE_BOOK.map((x) => x.text)).size).toBe(POSTS.length)
    const times = POSTS.map((p, i) => { const { path, time } = raceTrace(raceSlope(i), i); expect(path.every(Number.isFinite), p.id).toBe(true); expect(time, p.id).toBeGreaterThan(14); expect(time, p.id).toBeLessThan(52); return time })
    const mean = (l: number[]) => l.reduce((a, x) => a + x) / l.length
    expect(mean(times.slice(0, 5))).toBeGreaterThan(mean(times.slice(-5)) * 1.25)
    // rester appuyé tout du long suffit contre le premier, jamais contre le dernier
    const press = (i: number) => { const h = raceSlope(i), b = start(h); while (meters(b) < RACE_M) step(h, b, true); return b.time }
    expect(press(0)).toBeLessThan(times[0])
    expect(press(17)).toBeGreaterThan(times[17])
    const first = raceNext(s)!
    expect(first).toMatchObject({ id: 'tom', again: false })
    expect(finishRace(s, first, null, 12.2)).toMatchObject({ won: false, gems: 0, gap: 13 })
    expect(raceNext(s)!.id).toBe('tom')
    expect(finishRace(s, first, 30.04)).toMatchObject({ won: true, gems: RACE_GEMS, record: true, time: 30 })
    expect(finishRace(s, first, 33)).toMatchObject({ won: true, gems: 0, record: false, best: 30 })
    // le parc en parle : la victoire, puis l'élève qui roulait
    expect(lastBeaten(s)).toBe('Tom Ricard')
    const talk = echoes(s).flat()
    expect(talk.some((t) => t.includes('Tom Ricard'))).toBe(true)
    expect(talk.some((t) => t.includes('Honorine'))).toBe(true)
    expect(talk.join()).not.toMatch(/[{}]/)
    const fresh = newGame()
    fresh.totalDays = 5
    fresh.news = []
    inviteRace(fresh)
    expect(fresh.news).toEqual([])
    fresh.content.counters['roue-descentes'] = 3
    inviteRace(fresh)
    inviteRace(fresh)
    expect(fresh.news.map((n) => n.title)).toEqual(['Tom Ricard t’attend en haut'])
    expect([raceNext(s)!.id, racesWon(s), s.gems - gems]).toEqual(['maya', 1, RACE_GEMS])
    for (const p of POSTS) s.content.counters['coude:' + p.id] = 300
    expect(raceNext(s)!.again).toBe(true)
  })
  it('le temps du parc change la pente du jour, sans la rendre injuste', () => {
    const far = (['soleil', 'nuageux', 'pluie', 'orage'] as const).map((w) => { let all = 0; for (let d = 1; d <= 14; d++) { const h = slopeToday(d), b = start(h, inWeather(KNACKS.fanny, w)); while (daylight(b) > 0) step(h, b, slopeAt(h, b.x) > 0.05); all += meters(b) } return Math.round(all / 14) })
    expect(new Set(far).size, far.join()).toBe(4)
    expect(Math.max(...far) / Math.min(...far), far.join()).toBeLessThan(1.2)
    expect(new Set(Object.values(SKY_SAYS)).size).toBe(4)
  })
  it('des animaux font la sieste sur la pente du jour : les sauter remplit une page', () => {
    for (const l of Object.values(DOZERS)) expect(l.length).toBe(DOZER_KINDS)
    expect(new Set(Object.values(DOZERS).flat().map((d) => d.tale)).size).toBe(3 * DOZER_KINDS)
    const files = import.meta.glob('/public/art/animaux/*.png')
    for (const d of Object.values(DOZERS).flat()) expect(files[`/public/art/animaux/${d.id}.png`], d.id).toBeTruthy()
    let over = 0, met = 0
    for (let day = 1; day <= 12; day++) { const h = slopeToday(day), b = start(h); while (daylight(b) > 0) step(h, b, slopeAt(h, b.x) > 0.05); over += b.over.length; met += b.met }
    expect(over / 12, `${over} sur ${met}`).toBeGreaterThan(1.5) // on en saute en jouant simplement bien, jamais tous
    expect(over).toBeLessThan(met)
    const s = newGame(), page = ALBUM.find((p) => p.id === 'sautes')!
    finishWheel(s, { distance: 300, clean: 0, longest: 0, best: 0, sun: 0, over: [2, 2, 99] })
    expect(jumpedOver(s, 'blaireau')).toBe(2)
    expect(page.items.filter((x) => page.found(s, x.key)).map((x) => x.key)).toEqual(['blaireau'])
  })
  it('cinq élèves, cinq façons de rouler, un carnet de trois pages chacun', () => {
    const s = newGame(), page = ALBUM.find((p) => p.id === 'carnets')!
    expect(Object.keys(KNACKS).sort()).toEqual(PUMPERS.map((p) => p.id).sort())
    expect(new Set(Object.values(RIDER_WAY)).size).toBe(5)
    expect([WHEEL_BOOK.length, new Set(WHEEL_BOOK.map((x) => x.text)).size]).toEqual([15, 15])
    expect(wheelRider(s)).toBe('honorine')
    pickRider(s, 'suzon')
    expect(wheelRider(s)).toBe('suzon')
    s.content.counters['roue-qui'] = 99
    expect(wheelRider(s)).toBe('honorine')
    expect(keepRide(s, 'suzon', 400)).toBeNull()
    expect(keepRide(s, 'suzon', 1150)!.at).toBe(1100)
    expect(keepRide(s, 'suzon', 900)).toBeNull()
    expect(keepRide(s, 'suzon', NaN)).toBeNull()
    expect(riderBest(s, 'suzon')).toBe(1150)
    expect(page.items.filter((x) => page.found(s, x.key)).map((x) => x.key)).toEqual(['suzon:700', 'suzon:1100'])
    // chacun va à peu près aussi loin, à jeu égal : le choix est affaire de goût
    const far = Object.values(KNACKS).map((k) => { let all = 0; for (let d = 1; d <= 12; d++) { const h = hills(d, 'alpes'), b = start(h, k); while (daylight(b) > 0) step(h, b, slopeAt(h, b.x) > 0.05); all += meters(b) } return all / 12 })
    expect(Math.max(...far) / Math.min(...far), far.join()).toBeLessThan(1.35)
  })
  it('ses propres pistes se roulent dès deux éléments, qui façonnent la pente et relancent ; trois étoiles, payées une fois', () => {
    const s = newGame(), id = PISTES[0].id, p = s.pistes[id], gems = s.gems
    p.open = true; p.slots = p.slots.map(() => null); p.slots[0] = 'virage'
    expect(rides(s)).toEqual([])
    p.slots[2] = 'gue'
    expect(rides(s)).toMatchObject([{ id, stars: 0, elements: ['virage', 'gue'] }])
    const land = slopeOf(s, id)
    expect(land.marks.slice(0, 4).map((x) => x.at)).toEqual([0, 1, 0, 1])
    p.lv[2] = 5
    expect(slopeOf(s, id).marks[1].push).toBeGreaterThan(land.marks[1].push)
    p.lv[2] = NaN
    expect(slopeOf(s, id).marks[1].push).toBe(land.marks[1].push)
    const b = start(land)
    while (daylight(b) > 0) step(land, b, slopeAt(land, b.x) > 0.05)
    expect(b.mark).toBeGreaterThan(8)
    expect(meters(b)).toBeGreaterThan(STARS_AT[0]) // la première étoile est à portée de qui joue simplement bien
    expect(finishRide(s, id, STARS_AT[1])).toMatchObject({ gems: RIDE_GEMS[0] + RIDE_GEMS[1], record: true, line: { stars: 2, fresh: 2 } })
    expect(finishRide(s, id, 300)).toMatchObject({ gems: 0, record: false, line: { stars: 2, fresh: 0 } })
    expect(finishRide(s, id, 9999)).toMatchObject({ gems: RIDE_GEMS[2], line: { stars: 3, fresh: 1 } })
    expect([s.gems - gems, s.content.counters['roue-etoiles'], wheelBest(s)]).toEqual([10, 3, 0])
  })
  it('un défi par jour, payé une fois, qui se relève peu à peu', () => {
    const s = newGame(), great: Feat = { distance: 100, clean: 30, longest: 3, best: 30, sun: 9, over: [0, 1, 2, 3, 4, 5, 0, 1, 2] }, asked = new Set<string>()
    for (let day = 0; day < 60; day++) {
      s.totalDays = day
      const { text } = wheelDare(s), f = { ...great, distance: 5000 }
      asked.add(text)
      for (const p of POSTS) s.content.counters['roue:' + p.id] = 1
      expect(finishWheel(s, f)).toMatchObject({ gems: DARE_GEMS, dare: { won: true, text } })
      expect(wheelDare(s)).toMatchObject({ text, done: true })
      expect(finishWheel(s, f)).toMatchObject({ gems: 0, dare: null })
    }
    expect(asked.size).toBeGreaterThanOrEqual(20)
  })
})

describe('la rencontre de Greta, Silas et Tavita', () => {
  it('attend toutes les cartes, puis se suit jusqu’au bout quel que soit le choix', () => {
    const s = newGame(), first = PENPAL_DILEMMAS[0]
    for (const w of PENPALS) s.content.counters['carte-postale:' + w] = 8
    s.content.counters['carte-postale:' + PENPALS[0]] = 7
    expect(eligible(s, first)).toBe(false)
    s.content.counters['carte-postale:' + PENPALS[0]] = 8
    expect(eligible(s, first)).toBe(true)
    PENPAL_DILEMMAS.forEach((d, i) => { for (const c of d.choices) expect(c.out.then?.[0]).toBe(PENPAL_DILEMMAS[i + 1]?.id) })
  })
})

describe('les anciens élèves enseignent', () => {
  it('trente affirmations après le dernier diplôme, un jour sur deux, avec leur explication', () => {
    const s = newGame()
    s.content.counters['eleve:cours'] = 7
    s.totalDays = 40
    expect(currentClaim(s)).toBeNull() // en cours de formation, même tout en bas des niveaux
    s.content.counters['eleve:cours'] = PUPILS.length * LESSONS
    s.content.counters['eleve:jour'] = 40
    expect(claimWaiting(s)).toBe(false)
    s.totalDays = 42
    announceMonitors(s); announceMonitors(s)
    expect(s.news).toHaveLength(1)
    const gems = s.gems
    expect(judge(s, !CLAIMS[0].claim.right)).toMatchObject({ ok: false, gems: 0 })
    expect(judge(s, true)).toBeNull()
    for (let i = 1; i < CLAIMS.length; i++) { s.totalDays += 2; expect(judge(s, CLAIMS[i].claim.right)!.ok, CLAIMS[i].key).toBe(true) }
    s.totalDays += 2
    expect([claimsDone(s), claimsRight(s), currentClaim(s), judge(s, true)]).toEqual([30, 29, null, null])
    expect(s.gems - gems).toBe(29 * CLAIM_GEMS + 5 * MONITOR_GEMS)
  })
  it('autant de justes que de faux, sans ordre à deviner', () => {
    expect(Object.keys(MONITORS)).toEqual(PUPILS.map((p) => p.id))
    expect(CLAIMS.filter((c) => c.claim.right).length).toBe(15)
    expect(new Set(CLAIMS.map((c) => c.claim.title)).size).toBe(CLAIMS.length)
    expect(CLAIMS.some((c, i) => i > 3 && [1, 2, 3, 4].every((k) => CLAIMS[i - k].claim.right === c.claim.right))).toBe(false)
  })
})

describe('le secret de Dérailleur', () => {
  it('un chapitre tous les dix points après le huitième tour, jamais deux le même jour', () => {
    const s = newGame(), care = () => { s.totalDays++; return careDog(s, dogMood(s).id)! }
    s.content.flags.mascotte = true
    s.content.counters['chien:lien'] = 80
    expect(care().page).toBeUndefined()
    s.content.counters['chien:lien'] = secretAt(0) - 2
    expect(care()).toMatchObject({ page: SECRET[0], gems: SECRET_GEMS })
    expect(care().page).toBeUndefined()
    s.content.counters['chien:lien'] = 500 // vieille sauvegarde : tout se rattrape dans l’ordre
    for (let i = 1; i < SECRET.length; i++) expect(care().page).toBe(SECRET[i])
    expect([care().page, secretsRead(s)]).toEqual([undefined, SECRET.length])
    for (const p of SECRET) expect(files.has(`/public/art/chien/${p.img}.png`), p.img).toBe(true)
  })
})

describe('les titres des annonces', () => {
  it('sont courts et tous différents', () => {
    const { CASE_OPENS, ...titles } = HEADLINES, all = [...Object.values(titles).flat(), ...SPOTTED_TITLES]
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.replace('{x}', 'Marguerite Lenoir').length, t).toBeLessThanOrEqual(45)
    expect(new Set(CASE_OPENS).size).toBe(CASE_OPENS.length)
    for (const t of CASE_OPENS) expect(t, t).toMatch(/[^.!?]$/) // la phrase continue par « : Gestion, onglet Vie. »
  })
})

describe('les cartes postales', () => {
  it('deux invitations par montagne, puis la suite une fois un parc ouvert là-bas', () => {
    const all = Object.values(POSTCARDS).flat()
    expect(new Set(all.map((c) => c.text)).size).toBe(24)
    for (const c of all) {
      expect(files.has(`/public/art/histoires/${c.img}.png`), c.img).toBe(true)
      expect(c.text.length, c.text).toBeLessThanOrEqual(185)
    }
    expect(PENPALS).toEqual(['canyon', 'ile'])
    const s = newGame(), run = (levels: Record<string, number>, days: number) => { for (let i = 0; i < days; i++) { s.totalDays++; tickPostcards(s, levels) } }
    run({ alpes: 9 }, 30)
    expect(PENPALS.map((w) => cardsFrom(s, w))).toEqual([0, 0]) // le parc est encore trop petit
    s.xp = 1e6
    const gems = s.gems
    s.news = []
    run({ alpes: 9 }, POST_EVERY + 1)
    expect(s.news.map((n) => n.title)).toEqual(['Une carte de Silas', 'Une carte de Tavita'])
    run({ alpes: 9 }, 60)
    expect(PENPALS.map((w) => cardsFrom(s, w))).toEqual([FIRST_CARDS, FIRST_CARDS])
    run({ alpes: 9, ile: 1 }, 60)
    expect(PENPALS.map((w) => cardsFrom(s, w))).toEqual([FIRST_CARDS, 8])
    expect(s.gems - gems).toBe(FIRST_CARDS + 8)
    const page = ALBUM.find((p) => p.id === 'cartes')!
    expect(page.items.filter((x) => page.found(s, x.key))).toHaveLength(FIRST_CARDS + 8)
  })
})

describe('les rayons de l’album', () => {
  it('chaque page est dans un rayon et un seul, et l’album s’ouvre là où une récompense attend', () => {
    expect(SHELVES.flatMap((x) => x.pages).sort()).toEqual(ALBUM.map((p) => p.id).sort())
    const s = newGame()
    expect([firstShelf(s), albumTotal(s).got]).toEqual(['parc', 0])
    for (const id of Object.keys(TOY_TALES)) s.content.counters['jouet:' + id] = 1
    expect([firstShelf(s), shelfReady(s, 'jouer'), shelfReady(s, 'parc'), albumTotal(s).got]).toEqual(['jouer', 1, 0, Object.keys(TOY_TALES).length])
  })
})

describe('les explications des enfants', () => {
  it('chaque objet a la sienne, une seule fois, et seulement s’il a été rangé', () => {
    expect(Object.keys(TOY_TALES).sort()).toEqual(ALL_ITEMS.map((x) => x.id).sort())
    expect(new Set(Object.values(TOY_TALES).map((x) => x.by)).size).toBe(ALL_ITEMS.length)
    for (const x of Object.values(TOY_TALES)) expect(x.text.length, x.text).toBeLessThanOrEqual(150)
    const s = newGame(), l = Object.values(s.lots)[0], page = ALBUM.find((p) => p.id === 'jouets')!
    l.building = 'parcenfants'; l.buildLeft = 0
    s.totalDays = 6
    const { asked } = mess(6)
    expect(finishTidy(s, 3, 0)!.tales).toBe(3)
    expect(asked.map((a) => toldToy(s, a.id))).toEqual(asked.map((_, i) => i < 3))
    s.content.counters['rangement-jour'] = 0
    expect(finishTidy(s, ASKED, 10)!.tales).toBe(ASKED - 3)
    expect(page.items.filter((i) => page.found(s, i.key))).toHaveLength(ASKED)
  })
})

describe('la loge des groupes', () => {
  it('deux confidences par groupe, la première à quatre phrases, la seconde au morceau entier', () => {
    expect(LODGE.map((g) => g.band)).toEqual(GROUPS_ON.map((g) => g.name))
    expect(LODGE_AT[1]).toBe(ROUNDS)
    for (const x of LODGE.flatMap((g) => g.secrets)) expect(x.text.length, x.title).toBeLessThanOrEqual(230)
    const s = newGame(), l = Object.values(s.lots)[0], page = ALBUM.find((p) => p.id === 'loge')!
    const open = () => page.items.filter((i) => page.found(s, i.key)).length
    l.building = 'scene'; l.buildLeft = 0
    s.totalDays = 9
    const seen: [boolean, number][] = []
    for (const rounds of [LODGE_AT[0] - 1, LODGE_AT[0], ROUNDS, 2]) { seen.push([finishEncore(s, rounds)!.secret, open()]); s.totalDays += ENCORE_REST }
    expect(seen).toEqual([[false, 0], [true, 1], [true, 3], [false, 3]])
    s.content.counters['rappel-concerts'] = 1 // le même groupe revient : rien de neuf sans mieux jouer
    expect(finishEncore(s, LODGE_AT[0])!.secret).toBe(false)
    expect(lodgeOpen(s, 'Chambre à Air:1')).toBe(false)
  })
})

describe('les accusés de réception', () => {
  it('chaque destinataire écrit un mot, l’allonge au premier colis dans le mille, et la page se remplit', () => {
    expect(Object.keys(RECEIPTS).sort()).toEqual(DELIVERIES.map((d) => d.to).sort())
    for (const r of Object.values(RECEIPTS)) for (const t of [r.note, r.extra]) expect(t.length, t).toBeLessThanOrEqual(150)
    const s = newGame(), l = Object.values(s.lots)[0], page = ALBUM.find((p) => p.id === 'accuses')!
    l.building = 'tyrolienne'; l.buildLeft = 0
    const to = round(0).map((x) => x.to)
    s.totalDays = 0
    expect(finishParcels(s, ['mille', 'livre', 'rate'])!.thanks).toBe(2)
    expect(to.map((x) => receipt(s, x))).toEqual([2, 1, 0, 0, 0])
    expect(page.items.filter((i) => page.found(s, i.key)).map((i) => i.key).sort()).toEqual(to.slice(0, 2).sort())
    expect(receiptText(s, to[0])).toContain(RECEIPTS[to[0]].extra)
    expect(receiptText(s, to[1])).not.toContain(RECEIPTS[to[1]].extra)
    expect([signReceipt(s, to[0], false), signReceipt(s, to[1], false), signReceipt(s, to[1], true)]).toEqual([false, false, true])
  })
})

describe('le Grand Numéro', () => {
  it('un billet par rendez-vous réussi, une scène par poignée pleine, puis un mot à chaque reprise', () => {
    const s = newGame(), lots = Object.values(s.lots)
    s.totalDays = 5
    const build = (...ids: ('airbag' | 'scene' | 'parcenfants' | 'tyrolienne' | 'observatoire')[]) => ids.forEach((id, i) => { lots[i].owned = true; lots[i].building = id; lots[i].buildLeft = 0 })
    build('airbag', 'scene')
    expect([tickets(s), takeTicket(s, 'saut', true)]).toEqual([null, null])
    build('airbag', 'scene', 'parcenfants', 'tyrolienne', 'observatoire')
    expect(tickets(s)!.slots).toHaveLength(5)
    expect(takeTicket(s, 'saut', false)).toBeNull()
    expect([takeTicket(s, 'saut', true), takeTicket(s, 'saut', true), tickets(s)!.left]).toEqual(['billet', null, 4])
    const gems = s.gems
    for (const x of tickets(s)!.slots) if (!x.on) takeTicket(s, x.id, true) // la poignée commencée
    for (let n = 1; n < SHOW.length + 2; n++) for (const x of tickets(s)!.slots) takeTicket(s, x.id, true)
    expect([showsDone(s), showRead(s), tickets(s)!.left]).toEqual([SHOW.length + 2, [...SHOW, ...SHOW_TOUR.slice(0, 2)], 5])
    expect(s.gems - gems).toBe((SHOW.length + 1) * SHOW_GEMS + SHOW_LAST_GEMS)
    expect(OBJECTIVES.find((o) => o.id === 'numero')!.progress(s)).toEqual([SHOW.length, SHOW.length])
    for (let n = 2; n < SHOW_TOUR.length + 1; n++) for (const x of tickets(s)!.slots) takeTicket(s, x.id, true)
    expect([showRead(s).length, showTotal(s), showTotal(newGame())]).toEqual([SHOW.length + SHOW_TOUR.length, SHOW.length + SHOW_TOUR.length, SHOW.length])
    expect(s.gems - gems).toBe((SHOW.length + SHOW_TOUR.length - 1) * SHOW_GEMS + 2 * SHOW_LAST_GEMS)
    expect(OBJECTIVES.find((o) => o.id === 'numero-tournee')!.progress(s)).toEqual([SHOW_TOUR.length, SHOW_TOUR.length])
    expect(s.news.at(-1)!.text).toContain(SHOW_AFTER[0])
    for (const c of SHOW_TOUR) { expect(c.text.length, c.title).toBeLessThanOrEqual(290); expect(c.text).not.toMatch(/['"]/) }
    for (const c of [...SHOW, ...SHOW_TOUR]) expect(files.has(`/public/art/${c.img}.png`), c.img).toBe(true)
    for (const t of SHOW_AFTER) expect(t.length, t).toBeLessThanOrEqual(115)
  })
})

describe('les invitations à jouer', () => {
  it('chaque activité de bâtiment est annoncée à l’ouverture, puis rappelée une seule fois à qui n’y a jamais joué', () => {
    expect(PLAYS.filter((id) => !INVITES[id])).toEqual([])
    for (const x of Object.values(INVITES)) expect(x!.line.length, x!.line).toBeLessThanOrEqual(80)
    const s = newGame(), lots = Object.values(s.lots)
    openBuilding(s, 'airbag'); openBuilding(s, 'airbag')
    const [first, again] = s.news.slice(-2).map((n) => n.text)
    expect(first).toContain(INVITES.airbag!.line)
    expect(again).not.toContain(INVITES.airbag!.line)
    ;(['airbag', 'scene', 'snack', 'musee'] as const).forEach((id, i) => { lots[i].owned = true; lots[i].building = id; lots[i].buildLeft = 0 })
    s.content.counters[INVITES.musee!.day] = 4 // déjà joué
    s.news = []
    for (let n = 0; n < 6; n++) invitePlay(s)
    expect(s.news.map((n) => n.title)).toEqual([INVITES.snack!.title, INVITES.scene!.title])
  })
})

describe('les invitations du matin', () => {
  it('jamais plus de deux découvertes par une invitation, et aucune n’est perdue', () => {
    const s = newGame(), met = new Set<string>()
    for (const l of LOTS.slice(0, 3)) s.lots[l.id].owned = true
    const [a, b] = LOTS; s.lots[a.id].building = 'snack'; s.lots[b.id].building = 'lavage'
    for (s.totalDays = 3; s.totalDays < 16; s.totalDays++) {
      s.news.length = 0
      s.news.push({ title: 'x', text: 'x', hint: true })
      contentStartDay(s)
      const own = s.news.filter((n) => n.hint).map((n) => n.title)
      const invited = own.filter((x) => ['snack', 'lavage'].some((k) => INVITES[k as 'snack']!.title === x))
      invited.forEach((x) => met.add(x))
      expect(invited.length).toBeLessThanOrEqual(1)
      s.content.dilemma = null
    }
    expect(met.size).toBe(2)
  })
})

describe('le bulletin de Margaux', () => {
  it('note le parc tous les quatorze jours, et voit les progrès', () => {
    const s = newGame()
    s.totalDays = REPORT_FROM - 1; writeReport(s)
    expect(report(s)).toBeNull()
    s.totalDays = REPORT_FROM; s.today.satisfaction = 40; s.news.length = 0; writeReport(s)
    const a = report(s)!
    expect(a.marks.find((m) => m.id === 'humeur')).toMatchObject({ grade: 4, change: 0 })
    expect(s.news).toHaveLength(1)
    s.totalDays += 13; writeReport(s)
    expect(reportsDone(s)).toBe(1)
    s.totalDays += 1; s.today.satisfaction = 90; writeReport(s)
    expect(report(s)!.marks.find((m) => m.id === 'humeur')).toMatchObject({ grade: 9, change: 5 })
    for (const m of report(s)!.marks) { expect(m.grade).toBeGreaterThanOrEqual(0); expect(m.grade).toBeLessThanOrEqual(10) }
  })
  it('des mots tous différents, courts et sans vie locale', () => {
    const all = [...SUBJECTS.flatMap((x) => x.said.flat()), ...SCHOOL_WORDS.flat()]
    expect(new Set(all).size).toBe(all.length)
    for (const x of all) expect(x.length, x).toBeLessThanOrEqual(90)
    expect(all.join()).not.toMatch(/['"]|sapin|vache|neige|forêt|vallée|marmotte/)
  })
})

describe('les longues histoires laissent des traces', () => {
  const ids = (s: ReturnType<typeof newGame>) => SAGAS.filter((x) => x.when(s)).map((x) => x.id)
  it('rien au départ, puis chaque histoire à son heure', () => {
    const s = newGame(), c = s.content.counters
    s.totalDays = 40
    expect(ids(s)).toEqual([]); expect(sagaTalk(s)).toEqual([])
    c['chien:secret'] = 3
    expect(ids(s)).toEqual(['chien-secret'])
    c['chien:secret'] = SECRET.length // le secret est connu : on ne fait plus d'hypothèses
    expect(ids(s)).toEqual(['chien-garde'])
    c['duel:amis-perdus'] = 1; c['moniteur:cours'] = 1; c['visite-chez:0-1'] = 1; c['tresor:pas3'] = 6
    c['carte-postale:' + PENPALS[0]] = 3
    s.content.seen.rencontre4 = 30
    expect(ids(s)).toEqual(['cartes', 'visites', 'rencontre', 'megaride-ami', 'moniteurs', 'chien-garde', 'carte-futur', 'carte-futur-fin'])
    const told = new Set<string>()
    for (let i = 0; i < 8; i++, s.totalDays++) told.add(sagaTalk(s)[0])
    expect(told.size).toBe(8)
    expect(REVIEW_TEMPLATES.filter((x) => x.id.startsWith('saga-') && x.when(s))).toHaveLength(16)
    expect(ANGLES.filter((x) => x.id.startsWith('saga-') && x.when(s, null as never))).toHaveLength(8)
  })
  it('des textes courts, tous différents, avec de vraies images', () => {
    const all = SAGAS.flatMap((x) => [...x.talk, ...x.reviews.map((r) => r.text), x.une.title, x.une.lead])
    expect(new Set(all).size).toBe(all.length)
    for (const x of SAGAS) {
      expect(exists(x.une.img), x.une.img).toBe(true)
      for (const t of x.talk) expect(t.length, t).toBeLessThanOrEqual(110)
      for (const r of x.reviews) expect(r.text.length, r.text).toBeLessThanOrEqual(130)
    }
    expect(all.join()).not.toMatch(/['"]|sapin|vache/)
  })
  it('chaque histoire a de quoi varier, et tous ses mots s’entendent', () => {
    expect(Object.keys(MORE_SAGA_TALK).sort()).toEqual(SAGAS.map((x) => x.id).sort())
    const all = SAGAS.flatMap((x) => [...x.talk, ...MORE_SAGA_TALK[x.id]])
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) { expect(t.length, t).toBeLessThanOrEqual(110); expect(t).not.toMatch(/['"]|sapin|vache|neige\b.*piste|forêt|vallée|marmotte/) }
    const s = newGame()
    s.content.counters['chien:secret'] = 3
    // ceux qui parlent d’abord de leur journée : un numéro sur trois
    const heard = new Set(Array.from({ length: 200 }, (_, i) => dayTalk(s, { id: i * 3 + 2 })).flat())
    for (const line of sagaTalk(s)) expect(heard.has(line), line).toBe(true)
  })
})

describe('ce que le parc retient', () => {
  it('les riders parlent de l’accueil, du ciel et de la série, seulement quand c’est frais', () => {
    const s = newGame()
    s.totalDays = 12
    expect(echoes(s)).toEqual([])
    const [a, b] = Object.values(s.lots)
    a.building = 'observatoire'; b.building = 'pumptrack'; a.buildLeft = b.buildLeft = 0
    s.starToday = 'star2'
    expect(echoes(s)).toEqual([])
    host(s, 0); host(s, 0); finishSky(s, 0); finishPump(s, Array.from({ length: HOLLOWS }, (_, i) => i + 1))
    const said = echoes(s)
    expect(said.map((x) => x.length)).toEqual([HOSTED_TALK.length, SKY_TALK.length, PUMP_TALK.length])
    expect(said.flat().join()).not.toMatch(/[{}]|undefined/)
    expect(said[0][0]).toContain('Gus Barbier'); expect(said[2][0]).toContain('18')
    s.totalDays += 2; s.starToday = null
    expect(echoes(s)).toEqual([])
    expect(ECHO_NEWS.filter((x) => x.when(s)).map((x) => x.id)).toEqual(['serie-capucine'])
    for (const t of [...HOSTED_TALK, ...CLUMSY_TALK, ...SKY_TALK, ...PUMP_TALK]) expect(t.length, t).toBeLessThanOrEqual(110)
  })
  it('ils parlent aussi de la capsule, du grand jeu, des serviettes, des carnets, des terrains, des glaces, des tablées et des chansons', () => {
    const s = newGame()
    s.totalDays = 40
    expect([echoes2(s), ECHO_NEWS_2.filter((x) => x.when(s))]).toEqual([[], []])
    bury(s, keepsakes(s)[0].i)
    expect(echoes2(s).flat()[0]).toMatch(/ceci : la photo de l’équipe/)
    s.totalDays += CAPSULE_DAYS
    expect(echoes2(s)).toEqual([DUE_TALK])
    digUp(s)
    EATERS.forEach((_, i) => { s.content.counters['serviette:' + i] = 1 })
    for (const f of [...FAULTS, ...WOUNDS]) s.content.counters['appris:' + f.id] = 1
    for (const x of LOST_ITEMS) s.content.counters['merci:' + x.id] = 1
    for (const l of LOTS) s.content.counters['avant:' + l.id] = 1
    s.content.counters['jeu:bonnes'] = 20
    const seen = new Set<string>()
    CRAVINGS.forEach((_, i) => { s.content.counters['parfum-carte:' + i] = 1 })
    for (const x of STARS) s.content.counters['table-soir:' + x.id] = 1
    s.content.counters['camp-nb'] = VERSES.length
    for (const k of ['coffre-nb', 'casier-nb', 'panneau-nb', 'bancale-nb', 'dossier-nb', 'morceau:tout', 'resolution:reussies']) s.content.counters[k] = 12
    const all: string[] = []
    for (let i = 0; i < 12 * 36; i++, s.totalDays++) for (const l of echoes2(s)) { seen.add(l[0]); all.push(...l) }
    for (const x of [...CRAVINGS.map((c) => c.cone), ...Object.values(DINNERS).map((d) => d.title), ...VERSES.map((v) => v.lines[0]), ...SAFES.map((v) => v.item.slice(1)), ...STORED.map((v) => v.title.slice(1)), LOCKER_TALK[0], ...CARVED.map((v) => v.words), ...WORDS.map((v) => v.word.toLowerCase())]) expect(all.some((t) => t.includes(x)), x).toBe(true)
    for (const t of all) { expect(t).not.toContain('{x}'); expect(t.length, t).toBeLessThanOrEqual(150) }
    expect([NAPKIN_TALK, NOTEBOOK_TALK, PLACES_TALK, THANKS_TALK].every((l) => seen.has(l[0]))).toBe(true)
    expect(ECHO_NEWS_2.every((x) => x.when(s))).toBe(true)
    for (const x of ECHO_NEWS_2) { expect(x.title(s).length, x.id).toBeLessThanOrEqual(75); expect(x.lead(s)).not.toMatch(/undefined|NaN/); expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true) }
    for (const t of [BURIED_TALK, DUE_TALK, QUIZ_TALK, NAPKIN_TALK, NOTEBOOK_TALK, PLACES_TALK, THANKS_TALK, FLAVOR_TALK, DINNER_TALK, SONG_TALK, SAFE_TALK, LOCKER_TALK, PANEL_TALK, TABLE_TALK, WORD_TALK].flat()) { expect(t.length, t).toBeLessThanOrEqual(115); expect(t).not.toMatch(/['"]/) }
  })
})

describe('la carte de tournée', () => {
  it('un tampon par activité sans faute, une carte pleine par chapitre, puis un mot de l’équipe', () => {
    const s = newGame()
    s.totalDays = 5
    expect(tourCard(s)).toBeNull()
    expect(stampTour(s, 'snack', true)).toBeNull()
    const lots = Object.values(s.lots)
    for (const [i, id] of (['atelier', 'snack', 'secours', 'photo', 'lavage'] as const).entries()) { lots[i].owned = true; lots[i].building = id; lots[i].buildLeft = 0 }
    const card = tourCard(s)!
    expect(card.slots.length).toBeGreaterThanOrEqual(TOUR_MIN)
    expect(stampTour(s, card.slots[0].id, false)).toBeNull()
    expect(stampTour(s, card.slots[0].id, true)).toBe('tampon')
    expect(stampTour(s, card.slots[0].id, true)).toBeNull() // jamais deux fois le même
    expect(tourCard(s)!.left).toBe(card.left - 1)
    const gems = s.gems
    for (let n = 0; n < TOUR.length + 2; n++) for (const x of tourCard(s)!.slots) stampTour(s, x.id, true)
    expect(toursDone(s)).toBe(TOUR.length + 2)
    expect(tourRead(s)).toEqual([...TOUR, ...DAWN.slice(0, 2)])
    expect([tourTotal(s), tourTotal(newGame())]).toEqual([TOUR.length + DAWN.length, TOUR.length])
    expect(tourCard(s)!.left).toBe(card.slots.length)
    expect(s.gems - gems).toBe((TOUR.length + 1) * TOUR_GEMS + TOUR_LAST_GEMS)
    expect(s.content.journal.filter((j) => TOUR.some((c) => c.title === j.title))).toHaveLength(TOUR.length)
    for (const c of TOUR) if (c.img.includes('/')) expect(files.has(`/public/art/${c.img}.png`), c.img).toBe(true)
    for (let n = 2; n < DAWN.length + 1; n++) for (const x of tourCard(s)!.slots) stampTour(s, x.id, true)
    expect([tourRead(s).length, s.gems - gems]).toEqual([TOUR.length + DAWN.length, (TOUR.length + DAWN.length - 1) * TOUR_GEMS + 2 * TOUR_LAST_GEMS])
    expect(s.news.at(-1)!.text).toContain(TOUR_AFTER[0])
    expect(OBJECTIVES.find((o) => o.id === 'aube10')!.progress(s)).toEqual([DAWN.length, DAWN.length])
    for (const c of DAWN) { expect(c.text.length, c.title).toBeLessThanOrEqual(290); expect(c.text).not.toMatch(/['"]/); expect(files.has(`/public/art/${c.img}.png`) || c.img in BUILDINGS, c.img).toBe(true) }
    for (const t of TOUR_AFTER) expect(t.length, t).toBeLessThanOrEqual(115)
  })
})

describe('les rendez-vous qui reviennent', () => {
  it('chaque liste est complète, sans doublon, et tient dans une annonce', () => {
    expect(Object.keys(MORE_WORDS).sort()).toEqual(CRITERIA.map((c) => c.id).sort())
    expect(MORE_VERDICTS.map((v) => v.length)).toEqual([5, 5, 5, 5])
    const all = [...Object.values(MORE_BOASTS), ...MORE_VERDICTS, ...Object.values(MORE_WORDS), ...Object.values(MORE_MISS), INSPECTOR_HERE, PARTY_NEAR, DUEL_LOST].flat()
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(115)
    for (const t of [...INSPECTOR_HERE, ...PARTY_NEAR]) expect(t).toContain('{x}')
    expect([inTurn(['a', 'b'], NaN), inTurn(['a', 'b'], -3), inTurn(['a', 'b'], 3.6)]).toEqual(['a', 'a', 'b'])
  })
  it('deux duels sur le même terrain, deux contrats manqués et deux éditions du Guide ne disent pas la même chose', () => {
    const s = newGame(), first = boast(s, 0)
    s.content.counters['duel:gagnes'] = DUEL_KINDS.length
    expect(boast(s, 0)).not.toBe(first)
    expect(new Set([1, 2, 3].map(() => consolation(s, 'sentiers'))).size).toBe(3)
    s.xp = 8000; s.day = GUIDE_DAYS[0]
    const read = (day: number) => { s.totalDays = day; publishGuide(s); return guideReport(s)! }
    const one = read(10), two = read(24)
    expect(two.verdict).not.toBe(one.verdict)
    expect(s.news.at(-1)!.text).toContain(two.verdict)
    two.lines.forEach((l, i) => expect(l.word).not.toBe(one.lines[i].word))
  })
})

describe('le Guide des Sentiers', () => {
  const visit = () => { const s = newGame(); s.xp = 8000; s.day = GUIDE_DAYS[0]; s.totalDays = 10; return s }
  it('chaque critère a ses mots, chaque note son image', () => {
    for (const c of CRITERIA) for (const w of [...c.words, ...c.tip]) expect(w.length, c.id).toBeGreaterThan(8)
    for (const f of ['inspecteur', 'demasque', 'livre', 'sapin1', 'sapin2', 'sapin3']) expect(files.has(`/public/art/guide/${f}.png`), f).toBe(true)
  })
  it('un parc vide n’a pas de sapin, un parc parfait en a trois', () => {
    expect(sapins(0)).toBe(0)
    expect(sapins(CRITERIA.length * 2)).toBe(3)
    const s = visit()
    s.today.satisfaction = 20
    publishGuide(s)
    publishGuide(s)
    expect(s.news.length).toBe(1)
    expect(guideReport(s)!.sapins).toBeLessThan(2)
    expect(guideReport(s)!.lines.every((l) => l.grade === 2 || l.tip)).toBe(true)
    s.prestige.count++
    expect(guideReport(s)).toBeNull()
  })
  it('l’inspecteur se cache parmi les riders de la bonne tenue, jusqu’à ce qu’on le trouve', () => {
    const s = visit()
    const all = Array.from({ length: 600 }, (_, id) => ({ id }) as Rider)
    const some = all.filter((r) => isInspector(s, r))
    expect(some.length).toBeGreaterThan(20)
    expect(some.length).toBeLessThan(50)
    expect(some.every((r) => r.id % CHAR_COUNT === disguise(s).char)).toBe(true)
    unmask(s)
    expect(unmasked(s)).toBe(true)
    expect(all.some((r) => isInspector(s, r))).toBe(false)
    s.day++; s.totalDays++
    expect(all.some((r) => isInspector(s, r))).toBe(false)
  })
  it('deux visites par saison, et le compte à rebours tombe juste', () => {
    const s = visit()
    expect(nextVisit(s)).toBe(0)
    s.day = 25
    expect(nextVisit(s)).toBe(13)
  })
})

describe('les exploits', () => {
  it('chaque exploit a sa décision, et l’inverse', () => {
    expect(DEEDS.map((d) => d.id).sort()).toEqual([...DEED_DILEMMAS, ...AFTERMATH, ...MARGAUX_DILEMMAS].map((d) => d.id).sort())
  })
  it('une seule fois, un exploit à la fois', () => {
    const s = newGame()
    scheduleDeeds(s)
    expect(s.content.followUps).toEqual([])
    Object.assign(s.content.counters, { 'guide:trouve': 5, 'guide:record': 2 })
    scheduleDeeds(s)
    scheduleDeeds(s)
    expect(s.content.followUps.map((f) => f.id)).toEqual(['exploit-moustache'])
    s.content.followUps = []
    scheduleDeeds(s)
    expect(s.content.followUps.map((f) => f.id)).toEqual(['exploit-plaque'])
    s.content.followUps = []
    scheduleDeeds(s)
    expect(s.content.followUps).toEqual([])
  })
})

describe('les élèves', () => {
  const ready = () => { const s = newGame(); s.xp = 1e6; return s }
  it('un cours un jour sur deux, jusqu’au dernier diplôme, avec ou sans mention', () => {
    const none = newGame()
    expect(currentPupil(none)).toBeNull()
    expect(teach(none, 0)).toBeNull()
    const s = ready(), gems = s.gems
    let taught = 0
    for (let d = 0; d < 60; d++) {
      s.totalDays++
      if (!lessonWaiting(s)) { expect(teach(s, 0)).toBeNull(); continue }
      const second = lessonsDone(s) >= LESSONS && lessonsDone(s) < 2 * LESSONS
      expect(teach(s, second ? 1 : 0)!.right).toBe(!second)
      expect(teach(s, 0)).toBeNull() // un seul conseil par question
      taught++
    }
    expect(taught).toBe(PUPILS.length * LESSONS)
    expect(graduates(s)).toHaveLength(PUPILS.length)
    expect(PUPILS.map((p) => hasMention(s, p.id))).toEqual(PUPILS.map((_, i) => i !== 1))
    expect(s.gems - gems).toBe((PUPILS.length - 1) * (LESSONS * RIGHT_GEMS + MENTION_GEMS) + PUPILS.length * DIPLOMA_GEMS)
  })
  it('le bon conseil change de place, et les trois sont toujours proposés', () => {
    const s = ready(), places = new Set<number>()
    for (let n = 0; n < PUPILS.length * LESSONS; n++) {
      s.content.counters['eleve:cours'] = n
      const list = tips(s)
      expect(list.map((t) => t.id).sort()).toEqual([0, 1, 2])
      places.add(list.findIndex((t) => t.id === 0))
    }
    expect(places.size).toBe(3)
  })
  it('chaque élève a ses quatre dessins, ses leçons et un mot des autres riders ; annonce unique', () => {
    for (const p of PUPILS) {
      expect(p.lessons).toHaveLength(LESSONS)
      expect(PUPIL_SEEN[p.id], p.id).toBeTruthy()
      for (const k of ['debut', 'roule', 'chute', 'diplome']) expect(files.has(`/public/art/eleves/${p.id}-${k}.png`), p.id + k).toBe(true)
    }
    const s = ready(), n = s.news.length
    announcePupil(s); announcePupil(s)
    expect(s.news).toHaveLength(n + 1)
  })
  it('une sauvegarde abîmée ne bloque pas les cours', () => {
    for (const bad of [NaN, -4, 2.5, 1e9]) {
      const s = ready()
      Object.assign(s.content.counters, { 'eleve:cours': bad, 'eleve:jour': bad, 'eleve:suzon': bad })
      s.totalDays += 3
      expect(() => { currentPupil(s); tips(s); teach(s, 0) }).not.toThrow()
    }
  })
})

describe('la fête du parc', () => {
  const at = (day: number) => { const s = newGame(); s.xp = 1e6; s.day = day; s.totalDays = day; return s }
  const plan = (s: ReturnType<typeof newGame>, picks: number[]) => SLOTS.forEach((x, i) => expect(planParty(s, x.id, picks[i])).toBe(true))
  it('chaque public a sa combinaison, ses indices et son affiche', () => {
    expect(new Set(PUBLICS.map((p) => p.likes.join())).size).toBe(PUBLICS.length)
    for (const p of [...PUBLICS.map((x) => x.id), 'preparation', 'correcte', 'plate']) expect(files.has(`/public/art/fetes/${p}.png`), p).toBe(true)
    // chaque choix plaît à quelqu'un, sinon il ne servirait à rien
    SLOTS.forEach((x, i) => expect(new Set(PUBLICS.map((p) => p.likes[i])).size).toBe(x.choices.length))
  })
  it('se prépare trois jours, se joue une fois, et tous les publics passent', () => {
    expect(preparing(at(PARTY_DAY - 3))).toBe(false)
    expect(planParty(at(PARTY_DAY + 1), 'repas', 0)).toBe(false)
    const s = at(PARTY_DAY)
    for (let n = 0; n < PUBLICS.length; n++) {
      s.year = n + 1; s.day = PARTY_DAY; s.totalDays = n * 28 + PARTY_DAY
      const guests = nextPublic(s), gems = s.gems
      tickParty(s)
      expect(programReady(s)).toBe(false)
      plan(s, [...guests.likes])
      tickParty(s)
      expect(s.gems).toBe(gems) // rien avant le lendemain
      s.day++; s.totalDays++
      tickParty(s); tickParty(s)
      expect(s.gems - gems).toBe(PARTY_GEMS[3])
      expect(partyReport(s)).toMatchObject({ guests: { id: guests.id }, score: 3, img: guests.id })
    }
    expect(posters(s)).toHaveLength(PUBLICS.length)
  })
  it('sans programme complet, ou après un nouveau parc, rien n’est joué', () => {
    const s = at(PARTY_DAY)
    planParty(s, 'repas', 1)
    s.day++; s.totalDays++
    tickParty(s)
    expect(partyReport(s)).toBeNull()
    const t = at(PARTY_DAY)
    plan(t, [0, 0, 0])
    t.prestige.count++; t.day = PARTY_DAY + 2
    tickParty(t)
    expect(partyReport(t)).toBeNull()
  })
  it('un mauvais programme raconte ce qui a raté', () => {
    const s = at(PARTY_DAY)
    plan(s, nextPublic(s).likes.map((x) => (x + 1) % 3))
    s.day++; s.totalDays++
    tickParty(s)
    expect(partyReport(s)).toMatchObject({ score: 0, img: 'plate' })
    expect(posters(s)).toHaveLength(0)
  })
})

describe('la carte au trésor', () => {
  const ready = () => { const s = newGame(); s.xp = 1e6; s.totalDays = 9; return s }
  it('chaque montagne a six énigmes dans la carte, loin des terrains, et ses dessins', () => {
    for (const [w, h] of [...Object.entries(HUNTS), ...Object.entries(SEQUELS)]) {
      expect(h.riddles).toHaveLength(6)
      for (const r of h.riddles) {
        expect(r.x > MAP.x + 20 && r.x < MAP.x + MAP.w - 20 && r.y > MAP.y + 20 && r.y < MAP.y + MAP.h - 20, r.place).toBe(true)
        // les cachettes ne se touchent pas : une bonne réponse ne vaut pas pour deux énigmes
        for (const o of h.riddles) if (o !== r) expect(Math.hypot(o.x - r.x, o.y - r.y), `${r.place} / ${o.place}`).toBeGreaterThan(150)
      }
      for (const k of [w, 'coffre-' + w, 'carte', 'boite', 'pelle']) expect(files.has(`/public/art/tresor/${k}.png`), k).toBe(true)
    }
    for (const r of [...hunt.riddles, ...sequel.riddles]) for (const l of LOTS) expect(Math.hypot(l.x - r.x, l.y - r.y), `${r.place} / ${l.id}`).toBeGreaterThan(60)
  })
  it('une énigme par jour, le chaud et le froid, puis le coffre et son souvenir', () => {
    expect(riddle(newGame())).toBeNull()
    const s = ready(), gems = s.gems
    for (const r of hunt.riddles) {
      s.totalDays++
      expect(riddle(s)).toBe(r)
      expect(dig(s, r.x + 900, r.y, null)).toMatchObject({ found: false, say: 'Froid.' })
      expect(dig(s, r.x + 100, r.y, 900)).toMatchObject({ found: false, say: 'Brûlant ! Tu t’approches.' })
      expect(dig(s, r.x + 5, r.y, 100)).toMatchObject({ found: true })
      expect(riddle(s)).toBeNull()
      expect(dig(s, r.x, r.y, null)).toBeNull()
    }
    expect(treasureDone(s)).toBe(true)
    expect(hasSouvenir(s, TREASURE_KEY)).toBe(true)
    expect(s.gems - gems).toBe((hunt.riddles.length - 1) * CLUE_GEMS + CHEST_GEMS)
  })
  it('trois jours après le coffre, une deuxième carte, sans rejouer la première', () => {
    const s = ready()
    for (const r of hunt.riddles) { s.totalDays++; dig(s, r.x, r.y, null) }
    s.news = []
    const gems = s.gems
    announceTreasure(s)
    expect(s.news).toHaveLength(0)
    s.totalDays += SEQUEL_AFTER
    announceTreasure(s); announceTreasure(s)
    expect(s.news).toHaveLength(1)
    for (const r of sequel.riddles) {
      expect(riddle(s)).toBe(r)
      expect(dig(s, r.x, r.y, null)).toMatchObject({ found: true })
      expect(riddle(s)).toBeNull()
      s.totalDays++
    }
    expect(riddle(s)).toBeNull()
    expect(secondClues(s)).toBe(6)
    expect(currentHunt(s).key).toBe('2')
    expect(treasureDone(s)).toBe(true)
    expect(s.gems - gems).toBe(5 * CLUE_GEMS + CHEST_GEMS)
  })
  it('une troisième carte, au milieu de deux lieux déjà trouvés, loin des terrains', () => {
    const s = ready()
    for (const r of [...hunt.riddles, ...sequel.riddles]) { s.totalDays += SEQUEL_AFTER; expect(dig(s, r.x, r.y, null)).toMatchObject({ found: true }) }
    s.totalDays += SEQUEL_AFTER
    const gems = s.gems
    announceTreasure(s); announceTreasure(s)
    expect(s.news.at(-1)!.title).toBe('Une troisième carte, de ta main')
    for (const r of third.riddles) { expect(riddle(s)).toBe(r); expect(dig(s, r.x, r.y, null)).toMatchObject({ found: true }); s.totalDays++ }
    expect([riddle(s), thirdClues(s), secondClues(s), s.gems - gems]).toEqual([null, 6, 6, 5 * CLUE_GEMS + CHEST_GEMS])
    for (const w of Object.keys(HUNTS) as (keyof typeof HUNTS)[]) {
      const places = [...HUNTS[w].riddles, ...SEQUELS[w].riddles], h = thirdHunt(w, places)
      for (const r of h.riddles) {
        expect(r.x > MAP.x + 60 && r.x < MAP.x + MAP.w - 60, r.clue).toBe(true)
        for (const o of [...places, ...h.riddles]) if (o !== r) expect(Math.hypot(o.x - r.x, o.y - r.y), `${w} ${r.clue} / ${o.place}`).toBeGreaterThan(150)
      }
    }
    for (const r of third.riddles) for (const l of LOTS) expect(Math.hypot(l.x - r.x, l.y - r.y), r.clue).toBeGreaterThan(80)
  })
  it('la carte s’annonce une seule fois', () => {
    const s = ready(), n = s.news.length
    announceTreasure(s); announceTreasure(s)
    expect(s.news).toHaveLength(n + 1)
  })
})

describe('annonces du soir', () => {
  const n = (title: string, minor?: boolean) => ({ title, text: 'texte de ' + title, minor })
  it('jusqu’à trois annonces, rien ne change', () => {
    const list = [n('a'), n('b', true), n('c')]
    expect(condense(list)).toBe(list)
  })
  it('un même conseil change de mots à chaque rappel', () => {
    const all = Object.values(TIP_WORDS).flat(2)
    expect(new Set(all).size).toBe(all.length)
    for (const x of all) expect(x).not.toMatch(/['"]/)
    for (const id of Object.keys(TIP_WORDS)) {
      const s = newGame(), said: string[] = []
      while (tip(s, id)) said.push(tipWords(s, id, 'Une piste').text)
      expect(new Set(said).size, id).toBe(TIP_MAX)
      expect(said.join(), id).not.toContain('{x}')
    }
    expect(TIP_WORDS.descente.every(([, x]) => x.includes('« {x} »'))).toBe(true)
  })
  it('le canyon et l’île expliquent chaque geste avec leurs propres mots', () => {
    const every = [...Object.values(TIP_WORDS).flat(2), ...Object.values(ONCE).flatMap((o) => Object.values(o).flat())]
    for (const far of ['canyon', 'ile'] as const) {
      expect(Object.keys(TIPS_FAR[far]).sort()).toEqual(Object.keys(TIP_WORDS).sort())
      for (const [id, list] of Object.entries(TIPS_FAR[far])) {
        expect(list.length, id).toBe(TIP_MAX)
        list.forEach(([title, text]) => {
          expect(title.length, title).toBeLessThanOrEqual(45)
          expect(text.length, text).toBeLessThanOrEqual(170)
          expect(text.includes('{x}'), text).toBe(id === 'objet' || id === 'descente')
          expect(text, id).toMatch(id === 'descente' ? /« {x} ».*« Rouler »/ : id === 'roue' ? /« Roue libre »/ : /carte/) // le mode d'emploi reste entier
          every.push(title, text)
        })
      }
    }
    expect(new Set(every).size).toBe(every.length)
    for (const x of every) expect(x).not.toMatch(/['"]/)
    for (const w of ['alpes', 'canyon', 'ile'] as const) for (const id of Object.keys(ONCE) as (keyof typeof ONCE)[]) {
      const said = onceWords(id, 'Tino', w)
      expect(said.title + said.text).not.toContain('{x}')
      expect(said.text, id).toMatch(id === 'voyage' || id === 'capsule' ? /Gestion, onglet Vie/ : /carte/)
    }
  })
  it('une découverte n’est jamais réduite à un titre, et laisse passer le reste en attendant son tour', () => {
    const h = (title: string) => ({ ...n(title), hint: true })
    const out = condense([n('a', true), h('chien'), n('b'), n('c', true), h('carte'), n('d'), n('e')])
    expect(out.map((x) => x.title)).toEqual(['b', 'd', DIGEST, 'chien', 'carte'])
    expect(out[2].text).toBe('a · c · e')
    expect(condense(out)).toBe(out)
    expect([upNext(out, false), upNext(out.slice(3), false), upNext(out.slice(3), true), upNext([], true)]).toEqual([0, -1, 0, -1])
    const many = condense(Array.from({ length: 12 }, (_, i) => h('h' + i)))
    expect(many).toHaveLength(MAX_HINTS + MAX_WAITING) // au-delà, même les découvertes se regroupent
    expect(condense(many)).toBe(many)
  })
  it('au-delà, les importantes passent en entier et toutes les autres sont citées', () => {
    const out = condense([n('a', true), n('b'), n('c', true), n('d'), n('e')])
    expect(out.map((x) => x.title)).toEqual(['b', 'd', DIGEST])
    expect(out[2].text).toBe('a · c · e')
    // une nouvelle rafale complète le même résumé
    const more = condense([...out, n('f')])
    expect(more).toHaveLength(MAX_WAITING)
    expect(more.map((x) => x.title)).toEqual(['b', 'd', DIGEST])
    expect(more[2].text).toBe('a · c · e · f')
  })
})

describe('finale en direct', () => {
  const ready = (draw = 0.4) => {
    const s = newGame()
    s.totalDays = 9
    s.competition = { pisteId: 'lac', day: 9, tier: 0, format: 'descente' }
    s.time = LIVE_START
    expect(startFinal(s, () => draw)).toBe(true)
    return s
  }
  const at = (s: ReturnType<typeof newGame>, step: number) => { s.time = LIVE_START + ((LIVE_END - LIVE_START) / LIVE_STEPS) * (step + 0.5) }
  it('chaque aménagement a son passage au micro', () => {
    for (const el of ELEMENTS) expect(PASSAGE[el.id], el.id).toBeTruthy()
  })
  it('ne démarre que le jour de la course, à l’heure, et une seule fois', () => {
    const s = ready()
    expect(startFinal(s)).toBe(false)
    const other = newGame()
    other.time = LIVE_START
    expect(startFinal(other)).toBe(false)
    expect(livePassage(other)).toBeNull()
    s.competition!.done = true
    expect(isLive(s)).toBe(false)
  })
  it('le classement ne change pas quand on rouvre le jeu, et mène au vrai podium', () => {
    let near = 0
    for (let i = 0; i < 60; i++) {
      const s = ready(i / 60)
      const final = finalOrder(s)!.map((p) => p.name)
      for (let k = 0; k < LIVE_STEPS; k++) {
        at(s, k)
        const p = livePassage(s)!
        expect(p.step).toBe(k)
        expect([...p.order].sort()).toEqual([...final].sort())
        expect(p.say).not.toMatch(/undefined|null/)
        expect(livePassage(JSON.parse(JSON.stringify(s)))).toEqual(p)
      }
      if (final.slice(0, 3).includes(livePassage(s)!.order[0])) near++
    }
    expect(near).toBeGreaterThan(50)
  })
  it('garde les mêmes chances de victoire que le tirage d’avant', () => {
    const wins: Record<string, number> = {}, before: Record<string, number> = {}
    for (let i = 0; i < 3000; i++) {
      const a = finalOrder(ready((i * 0.6180339887) % 1))![0].name, b = runRace('descente')[0].name
      wins[a] = (wins[a] ?? 0) + 1
      before[b] = (before[b] ?? 0) + 1
    }
    for (const p of PROS) expect(Math.abs((wins[p.name] ?? 0) - (before[p.name] ?? 0)) / 3000).toBeLessThan(0.05)
  })
  it('la course jouée par le jeu suit la finale vue en direct', () => {
    const s = ready()
    const order = finalOrder(s)!.map((p) => p.name)
    s.time = LIVE_END - 1
    for (let i = 0; i < 400 && !s.competition!.done; i++) sim.tick(s, 0.05)
    expect(s.content.championship.results[0].podium).toEqual(order.slice(0, 3))
  })
  it('un coup de cloche par passage, une gemme pour les plus fidèles', () => {
    const s = ready()
    for (let k = 0; k < BELL_GOAL; k++) {
      expect(bellThanks(s, 'Noa')).toBe('')
      at(s, k)
      expect(canRing(s)).toBe(true)
      expect(ring(s)).toBe(true)
      expect(ring(s)).toBe(false)
    }
    const gems = s.gems
    expect(bellThanks(s, 'Noa')).toContain('Noa')
    expect(s.gems - gems).toBe(BELL_GEMS)
  })
  it('le pronostic est clos dès le départ, et le coureur choisi est suivi', () => {
    const s = ready()
    const name = favourites(s, 'descente')[0].name
    expect(setProno(s, name)).toBe(false)
    s.content.counters['direct:jour'] = 0
    expect(setProno(s, name)).toBe(true)
    s.content.counters['direct:jour'] = s.totalDays
    expect(followed(s, livePassage(s)!.order).map((x) => x.name)).toContain(name)
  })
})

describe('coureur parrainé', () => {
  const ready = () => {
    const s = newGame()
    s.money = 10000
    expect(sponsorPro(s, 'Inès Caron')).toEqual({ ok: true })
    return s
  }
  const skill = (s: ReturnType<typeof newGame>) => startList(s).find((p) => p.name === 'Inès Caron')!.skill
  const base = PROS.find((p) => p.name === 'Inès Caron')!.skill
  it('chaque coureur a sa voix, dans le même ordre', () => {
    expect(PRO_VOICES.map((v) => v[0])).toEqual(PROS.map((p) => p.name))
    expect(new Set(PRO_VOICES.flatMap((v) => v.slice(1))).size).toBe(PROS.length * 3)
    expect(Object.keys(MORE_CALLS)).toEqual(PROS.map((p) => p.name))
    const calls = Object.values(MORE_CALLS).flatMap((x) => [...x.podium, ...x.miss])
    expect(new Set([...calls, ...PRO_VOICES.flatMap((v) => v.slice(1))]).size).toBe(PROS.length * 7)
    for (const x of calls) { expect(x.length, x).toBeLessThanOrEqual(115); expect(x).not.toMatch(/['"%]/) }
  })
  it('l’entraînement aide une course, et moins si on le répète', () => {
    const s = ready()
    expect(startList(s)).toEqual(PROS)
    expect(setTraining(s, 'saut')).toBe(true)
    expect(skill(s)).toEqual({ ...base, saut: base.saut + TRAIN_FULL })
    phoneCall(s, PROS)
    expect(training(s)).toBeNull()
    expect(skill(s)).toEqual(base)
    setTraining(s, 'saut')
    expect(skill(s).saut).toBe(base.saut + TRAIN_AGAIN)
    setTraining(s, 'flow')
    expect(skill(s).flow).toBe(base.flow + TRAIN_FULL)
  })
  it('son mot suit sa dernière course, et tout repart de zéro au parrainage suivant', () => {
    const s = ready(), v = PRO_VOICES.find((x) => x[0] === 'Inès Caron')!
    expect(lastWord(s)).toBe(v[1])
    phoneCall(s, [PROS[2], ...PROS.filter((_, i) => i !== 2)])
    expect(lastWord(s)).toBe(v[2])
    const missed = phoneCall(s, [...PROS.filter((_, i) => i !== 2), PROS[2]])!
    expect(lastWord(s)).toBe(MORE_CALLS['Inès Caron'].miss[0]) // deuxième appel : un autre mot que le premier
    expect(missed.text).toMatch(/Cette course se jouait/)
    s.content.championship.sponsored = null
    expect(phoneCall(s, PROS)).toBeNull()
    expect(setTraining(s, 'flow')).toBe(false)
    s.money = 10000
    sponsorPro(s, 'Inès Caron')
    expect(lastWord(s)).toBe(v[1])
  })
  it('ne change plus une fois la finale partie, et reste un coup de pouce', () => {
    const s = ready()
    let plain = 0, trained = 0
    for (let i = 0; i < 4000; i++) if (runRace('enduro')[0].name === 'Inès Caron') plain++
    setTraining(s, 'technique')
    for (let i = 0; i < 4000; i++) if (runRace('enduro', Math.random, [], startList(s))[0].name === 'Inès Caron') trained++
    expect(trained).toBeGreaterThan(plain)
    expect(trained / 4000).toBeLessThan(0.75)
    s.competition = { pisteId: 'lac', day: s.totalDays, tier: 0, format: 'enduro' }
    s.time = LIVE_START
    startFinal(s)
    for (const st of STYLES) expect(setTraining(s, st)).toBe(false)
  })
})

describe('livre des excuses', () => {
  const fall = (s: ReturnType<typeof newGame>) => {
    const r = { id: 1, phase: 'riding', fell: true, told: false, down: 2, sat: 50, x: 100, y: 100 } as Rider
    s.riders = [r]
    return r
  }
  it('un rider tombé raconte une seule fois, et repart plus vite', () => {
    const s = newGame(), r = fall(s)
    expect(fallenAt(s, 100, 90, 30)).toBe(r)
    expect(fallenAt(s, 300, 90, 30)).toBeNull()
    const gems = s.gems
    expect(hearExcuse(s, r)).toBeTruthy()
    expect(s.gems).toBe(gems + 1)
    expect(r.down).toBeLessThan(1)
    expect(hasStory(s, r)).toBe(false)
    expect(hearExcuse(s, r)).toBeNull()
  })
  it('deux nouvelles excuses par jour au plus, jamais deux fois la même, jusqu’à la dernière', () => {
    const s = newGame()
    for (let day = 0; day < EXCUSES.length / EXCUSE_DAILY; day++) {
      for (let i = 0; i < EXCUSE_DAILY; i++) expect(hearExcuse(s, fall(s))).toBeTruthy()
      expect(hearExcuse(s, fall(s))).toBeNull()
      expect(excusesHeard(s)).toBe((day + 1) * EXCUSE_DAILY)
      s.totalDays++
    }
    // le livre est plein : plus rien à entendre, mais une excuse à souffler par jour
    expect(hearExcuse(s, fall(s))).toBeNull()
    expect(hasStory(s, fall(s))).toBe(true)
    expect(whisper(s, [0, 0, 0])).toBeTruthy()
    expect(hasStory(s, fall(s))).toBe(false)
    s.totalDays++
    expect(hasStory(s, fall(s))).toBe(true)
  })
  it('l’excuse sur mesure : trois morceaux au goût de qui attend, une fois par jour', () => {
    const s = newGame(), seen = new Map<string, string>()
    s.totalDays = 40
    for (let n = 0; n < LISTENERS.length * 2; n++, s.totalDays++) {
      const who = listenerNow(s), steps = PIECES.map((_, k) => piecesNow(s, k))
      for (const list of steps) expect(new Set(list.map((x) => x.taste)).size).toBe(3)
      expect(seen.get(who.id)).not.toBe(steps[0].map((x) => x.text).sort().join())
      seen.set(who.id, steps[0].map((x) => x.text).sort().join())
      const best = steps.map((list) => list.findIndex((x) => x.taste === who.taste)), gems = s.gems
      const wrong = n < LISTENERS.length // d'abord tout faux, puis tout juste
      const r = whisper(s, wrong ? best.map((i) => (i + 1) % 3) : best)!
      expect([r.score, r.reply, r.gems, s.gems - gems]).toEqual(wrong ? [0, who.none, 1, 1] : [3, who.all, 2, 2])
      expect(convinced(s, who.id)).toBe(!wrong)
      expect([tailorToday(s), whisper(s, best)]).toEqual([false, null])
    }
    expect(convincedCount(s)).toBe(LISTENERS.length)
    // le bon morceau n'est pas toujours à la même place
    for (const t of TASTES) expect(new Set(Array.from({ length: 12 }, (_, n) => { s.content.counters['sur-mesure:nb'] = n; return piecesNow(s, 0).findIndex((x) => x.taste === t) })).size).toBe(3)
  })
  it('l’excuse sur mesure : des textes propres, trois goûts à égalité', () => {
    for (const t of TASTES) expect(LISTENERS.filter((x) => x.taste === t)).toHaveLength(4)
    for (const step of PIECES) for (const t of TASTES) expect(new Set(step[t]).size).toBe(6)
    const longest = PIECES.map((p) => Object.values(p).flat().sort((a, b) => b.length - a.length)[0])
    expect(tell(longest).length).toBeLessThanOrEqual(180)
    for (const x of LISTENERS) {
      expect(exists(x.img), x.img).toBe(true)
      for (const t of [x.said, x.all, x.half, x.none]) { expect(t.length, t).toBeLessThanOrEqual(100); expect(t).not.toMatch(/['"]/) }
    }
  })
  it('chaque excuse a son dessin', () => {
    for (const x of EXCUSES) expect(files.has(`/public/art/histoires/${x.img}.png`), x.img).toBe(true)
    expect(new Set(EXCUSES.map((x) => x.img)).size).toBe(EXCUSES.length)
  })
})

describe('le coup de Mega Ride', () => {
  const ready = (from: number, kind: number) => {
    const s = newGame()
    s.content.counters['duel:debut'] = from
    s.content.counters['duel:terrain'] = kind
    s.totalDays = from + 3
    s.history = [0, 1, 2, 3].map((i) => ({ day: from - 1 + i, revenue: 1000, riders: 100, sat: 70 })) as typeof s.history
    return s
  }
  it('trois plans et trois ripostes par terrain, tous différents', () => {
    expect(PLOYS).toHaveLength(DUEL_KINDS.length)
    for (const l of PLOYS) expect(l).toHaveLength(3)
    for (const k of ['rumour', 'answer', 'win', 'plan'] as const) expect(new Set(PLOYS.flat().map((p) => p[k])).size).toBe(DUEL_KINDS.length * 3)
  })
  it('la bonne riposte fait baisser son score, une mauvaise n’y change rien, et on ne choisit qu’une fois', () => {
    const plans = new Set<number>()
    for (let from = 5; from < 40; from++) for (let kind = 0; kind < 3; kind++) {
      const right = PLOYS[kind].findIndex((p) => p.rumour === ployOf(ready(from, kind))!.rumour)
      plans.add(right)
      for (let i = 0; i < 3; i++) {
        const s = ready(from, kind), before = duel(s)!
        expect(counterPloy(s, i)).toBe(true)
        expect(counterPloy(s, right)).toBe(false)
        expect(ployOf(s)!.right).toBe(i === right)
        const after = duel(s)!
        expect(after.score).toBe(before.score)
        if (i === right) expect(after.rival).toBeLessThan(before.rival)
        else expect(after.rival).toBe(before.rival)
      }
    }
    expect(plans.size).toBe(3)
    expect(counterPloy(newGame(), 0)).toBe(false)
  })
})

describe('surpris à la pause', () => {
  it('chaque gérant parle avec au moins un collègue, et les conversations tiennent en quelques bulles', () => {
    expect(new Set(BANTER.map((b) => b.id)).size).toBe(BANTER.length)
    const who = new Set(BANTER.flatMap((b) => b.who))
    for (const id of Object.keys(STAFF)) expect(who.has(id as (typeof BANTER)[number]['who'][number]), id).toBe(true)
    for (const b of BANTER) {
      expect(b.who[0]).not.toBe(b.who[1])
      for (const id of b.who) expect(STAFF[id], id).toBeTruthy()
      expect(b.lines.length).toBeGreaterThanOrEqual(3)
      expect(b.lines.length).toBeLessThanOrEqual(5)
    }
  })
  it('seulement entre gérants engagés, tous les deux jours, sans répétition', () => {
    const s = newGame()
    s.totalDays = 10
    for (const id of Object.keys(STAFF) as (keyof typeof s.buildings)[]) s.buildings[id].manager = false
    expect(overhear(s)).toBeNull()
    for (const l of Object.values(s.lots)) l.building = null as never
    const ids = Object.keys(STAFF) as (keyof typeof s.buildings)[]
    Object.keys(s.lots).forEach((l, i) => { if (ids[i]) { s.lots[l].building = ids[i] as never; s.lots[l].buildLeft = 0; s.buildings[ids[i]].manager = true } })
    const first = overhear(s)
    expect(first).toBeTruthy()
    s.totalDays++
    expect(overhear(s)).toBeNull()
    for (let i = 0; i < 100; i++) { s.totalDays += BANTER_EVERY; overhear(s) }
    const heard = overheard(s)
    expect(heard.length).toBeGreaterThan(5)
    expect(heard.at(-1)).toBe(first)
    for (const b of heard) for (const id of b.who) expect(s.buildings[id].manager).toBe(true)
  })
})

describe('nom des pistes', () => {
  it('une piste rebaptisée garde son nom après une sauvegarde, et retrouve le sien si on l’efface', () => {
    const s = newGame(), p = PISTES[0], first = p.name
    expect(nameTrail(s, p.id, '  La «Fondue»  ')).toBe(true)
    expect(p.name).toBe('La Fondue')
    applyTrailNames(newGame())
    expect(p.name).toBe(first)
    applyTrailNames(deserialize(serialize(s))!)
    expect(p.name).toBe('La Fondue')
    expect(nameTrail(s, PISTES[1].id, 'la fondue')).toBe(false)
    expect(nameTrail(s, PISTES[1].id, first)).toBe(false)
    expect(nameTrail(s, 'inconnue', 'Test')).toBe(false)
    expect(nameTrail(s, p.id, ' ')).toBe(true)
    expect(p.name).toBe(originalName(p.id))
    expect(s.content.pisteNames).toEqual({})
  })
  it('une sauvegarde abîmée ne casse pas les noms', () => {
    const s = newGame()
    s.content.pisteNames = { [PISTES[0].id]: 12, [PISTES[1].id]: '   ', autre: 'Oui' } as never
    applyTrailNames(deserialize(serialize(s))!)
    for (const p of PISTES) expect(p.name).toBe(originalName(p.id))
  })
  it('les idées tiennent sur le panneau', () => {
    expect(new Set(TRAIL_IDEAS).size).toBe(TRAIL_IDEAS.length)
    for (const n of TRAIL_IDEAS) expect(cleanName(n)).toBe(n)
    expect(TRAIL_IDEAS).toContain(trailIdea())
  })
})

describe('les premiers jours', () => {
  it('le premier jour a ses moments, jamais deux à la fois ni deux fois le même', () => {
    const s = newGame(), titles = new Set(FIRST_MOMENTS.map((m) => m.title)), seen: string[] = []
    for (let i = 0; i < 9000 && s.totalDays <= FIRST_DAYS; i++) {
      sim.tick(s, 0.1)
      const now = s.news.filter((n) => titles.has(n.title)).map((n) => n.title)
      expect(now.length).toBeLessThanOrEqual(1)
      seen.push(...now)
      s.news = []
    }
    expect(new Set(seen).size).toBe(seen.length)
    expect(seen).toEqual(expect.arrayContaining(['La toute première descente', 'Papi Roger pousse le portail', 'Le facteur ralentit']))
  })
  it('se tait ensuite', () => {
    const s = newGame()
    s.time = 12 * 60
    s.totalDays = FIRST_DAYS + 1
    firstDays(s)
    expect(s.news).toHaveLength(0)
  })
  it('chaque moment a son image', () => {
    for (const m of FIRST_MOMENTS) expect(files.has(`/public/art/${m.img}.png`), m.id).toBe(true)
  })
})

describe('carte postale', () => {
  it('chaque timbre a son image et chaque mot tient sur une ligne', () => {
    for (const x of STAMPS) expect(files.has(`/public/art/${x}.png`), x).toBe(true)
    expect(new Set(WISHES).size).toBe(WISHES.length)
    for (const w of WISHES) expect(w.length, w).toBeLessThanOrEqual(48)
  })
})

describe('carnet de nuit', () => {
  it('seulement avec une piste éclairée, une fois par soir, et le tout se complète', () => {
    const s = newGame()
    s.time = NIGHT_HOUR + 1
    expect(nightMoment(s, () => 0)).toBeNull()
    s.pistes[PISTES[0].id].open = true
    s.pistes[PISTES[0].id].lit = true
    s.weather = 'pluie'
    expect(nightMoment(s, () => 0.99)).toBeTruthy() // la première soirée a toujours son histoire
    expect(nightMoment(s, () => 0)).toBeNull()
    for (let i = 0; i < 30; i++) { s.totalDays++; nightMoment(s, () => 0) }
    expect(nightsSeen(s)).toBe(NIGHTS.filter((n) => !n.clear).length)
    s.weather = 'soleil'
    const dry = newGame()
    Object.assign(dry, { time: s.time, weather: 'soleil' })
    Object.assign(dry.pistes[PISTES[0].id], { open: true, lit: true })
    for (let i = 0; i < 40; i++) { dry.totalDays++; nightMoment(dry, () => 0) }
    expect(nightsSeen(dry)).toBe(NIGHTS.filter((n) => !n.rain).length)
    for (let i = 0; i < 30; i++) { s.totalDays++; nightMoment(s, () => 0) }
    expect(nightsSeen(s)).toBe(NIGHTS.length)
    for (const n of NIGHTS) expect(files.has(`/public/art/${n.img}.png`), n.id).toBe(true)
  })
  it('le carnet plein : chaque soirée revient une fois, puis la nuit blanche', () => {
    expect(Object.keys(NIGHTS_AGAIN).sort()).toEqual(ALL_NIGHTS.map((n) => n.id).sort())
    for (const n of ALL_NIGHTS) {
      const a = NIGHTS_AGAIN[n.id]
      expect(a.name).not.toBe(n.name)
      expect(a.text.length, a.name).toBeLessThanOrEqual(180)
      expect(a.text).not.toMatch(/['"]/)
    }
    const s = newGame()
    Object.assign(s, { time: NIGHT_HOUR + 1, weather: 'soleil' })
    Object.assign(s.pistes[PISTES[0].id], { open: true, lit: true })
    NIGHTS.forEach((n, i) => { s.content.counters['nuit:' + n.id] = 100 - i })
    s.totalDays = 100
    const oldest = [...NIGHTS].reverse().find((n) => !n.rain)!, gems = s.gems
    expect(nightMoment(s, () => 0)!.name).toBe(NIGHTS_AGAIN[oldest.id].name)
    expect([nightAgain(s, oldest.id), s.gems - gems, nightsSeen(s)]).toEqual([true, NIGHT_GEMS, NIGHTS.length])
    for (let i = 0; i < 40; i++) { s.totalDays++; nightMoment(s, () => 0) }
    expect(nightsAgain(s)).toBe(NIGHTS.filter((n) => !n.rain).length) // celles de la pluie attendent la pluie
    s.weather = 'pluie'
    for (let i = 0; i < 5; i++) { s.totalDays++; nightMoment(s, () => 0) }
    expect(nightsAgain(s)).toBe(NIGHTS.length)
    s.weather = 'soleil'; s.totalDays++
    expect(nightMoment(s, () => 0.99)!.name).toBe(WHITE_NIGHT.name)
    s.totalDays++
    expect(nightMoment(s, () => 0)).toBeNull()
  })
})

describe('records farfelus', () => {
  const ready = () => {
    const s = newGame()
    s.xp = 9000
    s.totalDays = 10
    s.history = [7, 8, 9].map((day) => ({ day, revenue: 1000, riders: 40, sat: 70 }))
    s.lastDay = { ...s.today, riders: 40, forfaits: 700, services: 300, satisfaction: 70 }
    return s
  }
  it('chaque record a trois objectifs croissants et une image', () => {
    const s = ready()
    expect(featsOpen(s)).toBe(true)
    expect(featsOpen(newGame())).toBe(false)
    for (const f of FEATS) {
      const [a, b, c] = f.targets(s)
      expect(a > 0 && b > a && c > b, f.id).toBe(true)
      expect(files.has(`/public/art/${f.img}.png`), f.id).toBe(true)
    }
  })
  it('se joue le lendemain, et un meilleur palier ne paie que la différence', () => {
    const s = ready(), g = s.gems
    expect(announce(s, 'tutu', 0)).toBe(true)
    s.today.riders = 999
    checkFeat(s)
    expect(featRank(s, 'tutu')).toBe(0) // la veille ne compte pas
    s.totalDays++
    checkFeat(s)
    expect(featRank(s, 'tutu')).toBe(1)
    expect(attempt(s)).toBeNull()
    expect(announce(s, 'tutu', 0)).toBe(false)
    expect(announce(s, 'tutu', 2)).toBe(true)
    s.totalDays++
    checkFeat(s)
    expect(s.gems - g).toBe(FEAT_GEMS[2])
  })
  it('midi : seulement entre midi et 13 h ; le carnet du notaire a une ligne par record', () => {
    const s = ready()
    announce(s, 'midi', 0)
    s.totalDays++
    s.time = 11 * 60; s.today.riders = 500
    checkFeat(s)
    s.time = 12 * 60
    checkFeat(s)
    expect(attempt(s)).not.toBeNull()
    s.today.riders += attempt(s)!.target
    checkFeat(s)
    expect(featRank(s, 'midi')).toBe(1)
    announce(s, 'midi', 1)
    s.totalDays++
    s.time = 13 * 60
    checkFeat(s)
    expect(attempt(s)).toBeNull() // trop tard
    expect(notaryNote(s)).toBe(NOTARY[0])
    expect(NOTARY.length).toBe(FEATS.length)
  })
  it('la grasse matinée ne compte qu’après 15 h, et les bonjours partent de zéro', () => {
    const s = ready()
    s.content.counters.saluts = 500
    announce(s, 'grasse', 0)
    s.totalDays++
    s.time = 10 * 60
    s.today.riders = 300
    checkFeat(s)
    s.time = 15 * 60
    checkFeat(s)
    expect(featRank(s, 'grasse')).toBe(0)
    s.today.riders += attempt(s)!.target
    checkFeat(s)
    expect(featRank(s, 'grasse')).toBe(1)
    announce(s, 'poignee', 0)
    s.totalDays++
    checkFeat(s)
    expect(featRank(s, 'poignee')).toBe(0)
    s.content.counters.saluts += 8
    checkFeat(s)
    expect(featRank(s, 'poignee')).toBe(1)
  })
  it('le pyjama s’arrête à midi, le sourire se juge le soir, les travaux partent de zéro', () => {
    const s = ready()
    announce(s, 'pyjama', 0)
    s.totalDays++
    s.time = 12 * 60
    s.today.riders = 999
    checkFeat(s)
    expect(attempt(s)).toBeNull()
    expect(featRank(s, 'pyjama')).toBe(0)
    announce(s, 'sourire', 0)
    s.totalDays++
    s.today.visits = 10
    s.today.satisfaction = 900
    checkFeat(s)
    expect(featRank(s, 'sourire')).toBe(0)
    checkFeat(s, 'soir')
    expect(featRank(s, 'sourire')).toBe(1)
    announce(s, 'pelle', 0)
    s.totalDays++
    checkFeat(s)
    expect(attempt(s)!.feat.value(s)).toBe(0)
    s.pistes[PISTES[0].id].lv = s.pistes[PISTES[0].id].lv.map(() => 3)
    checkFeat(s)
    expect(featRank(s, 'pelle')).toBe(1)
  })
})

describe('phrases des riders', () => {
  it('chaque élément, chaque saison à thème et chaque montagne a les siennes', () => {
    for (const list of [AHEAD, MORE_AHEAD, LAST_AHEAD]) expect(Object.keys(list).sort()).toEqual(ELEMENTS.map((e) => e.id).sort())
    for (const t of [...Object.values(MORE_AHEAD).flat(), ...Object.values(LAST_AHEAD).flat(2)]) expect(t.length, t).toBeLessThanOrEqual(110)
    const every = [AHEAD, MORE_AHEAD, LAST_AHEAD].flatMap((l) => Object.values(l).flat(2) as string[])
    expect(new Set(every).size).toBe(every.length)
    expect(every.join()).not.toMatch(/['"]|sapin|vache|neige|forêt|vallée|marmotte/)
    expect(Object.keys(THEME).sort()).toEqual(SEASON_THEMES.map((t) => t.id).sort())
    expect(Object.keys(PLACE).sort()).toEqual(WORLDS.map((w) => w.id).sort())
  })
  it('un rider parle de l’aménagement qui arrive, pas de celui qu’il a passé', () => {
    const s = newGame(), p = PISTES[0]
    const says = (id: string) => thoughtsOf(s, r).some((t) => [AHEAD[id][0], MORE_AHEAD[id][0], ...LAST_AHEAD[id][0]].includes(t))
    s.pistes[p.id].slots = p.slots.map((_, i) => (i === 0 ? 'gue' : i === 1 ? 'tunnel' : null))
    const r = { id: 3, kind: 'debutant', phase: 'riding', pisteId: p.id, pathLen: 100, dist: p.slots[0] * 100 - 1, needs: [], sat: 70 } as unknown as Rider
    expect(says('gue')).toBe(true)
    r.dist = p.slots[0] * 100 + 1
    expect(says('tunnel')).toBe(true)
    expect(says('gue')).toBe(false)
    r.dist = 100
    for (const t of say('nue', p.name)) expect(thoughtsOf(s, r)).not.toContain(t)
  })
})

describe('les riders connaissent la vraie date', () => {
  it('chacun son moment, le plus rare d’abord', () => {
    const at = (y: number, m: number, d: number, h: number) => realTalk(new Date(y, m - 1, d, h))
    expect(at(2026, 12, 24, 23)).toBe(REAL_LINES.noel)
    expect(at(2026, 12, 31, 12)).toBe(REAL_LINES.fin)
    expect(at(2027, 1, 1, 9)).toBe(REAL_LINES.nouvelan)
    expect(at(2027, 7, 14, 15)[0]).toContain(holidayOf(new Date(2027, 6, 14))!.name)
    expect(at(2027, 1, 12, 9)).toBe(REAL_LINES.janvier)
    expect(at(2027, 1, 6, 9)).toHaveLength(REAL_LINES.fete.length)
    expect(at(2027, 3, 9, 2)).toBe(REAL_LINES.nuit)
    expect(at(2027, 3, 9, 6)).toBe(REAL_LINES.matin)
    expect(at(2027, 3, 8, 10)).toBe(REAL_LINES.lundi)
    expect(at(2027, 3, 12, 10)).toBe(REAL_LINES.vendredi)
    expect(at(2027, 3, 13, 10)).toBe(REAL_LINES.weekend)
    expect(at(2027, 3, 9, 12)).toBe(REAL_LINES.midi)
    expect(at(2027, 3, 9, 19)).toBe(REAL_LINES.soir)
    expect(at(2027, 3, 9, 15)).toBe(MONTH_LINES[2])
    expect(MONTH_LINES.map((l) => l.length)).toEqual(Array(12).fill(4))
  })
  it('un rider sur six, et toutes les phrases s’entendent', () => {
    const now = new Date(2026, 11, 24, 10)
    const said = Array.from({ length: 3000 }, (_, id) => realLine({ id }, now)).filter(Boolean)
    expect(said.length / 3000).toBeGreaterThan(0.12); expect(said.length / 3000).toBeLessThan(0.22)
    expect(new Set(said).size).toBe(REAL_LINES.noel.length)
    const all = [...Object.values(REAL_LINES), ...MONTH_LINES].flat()
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) { expect(t.length, t).toBeLessThanOrEqual(115); expect(t).not.toMatch(/['"]|sapin|vache|neige/) }
    for (const h of HOLIDAYS) expect(h.name.length, h.name).toBeLessThanOrEqual(50)
  })
})

describe('réponses aux petites annonces', () => {
  it('chaque annonce a deux réponses, une seule fois par édition', () => {
    expect(REPLIES).toHaveLength(ADS.length)
    const s = newGame(), gems = s.gems
    expect(sendReply(s, 0)).toBe(false)
    s.day = 8
    s.totalDays = 8
    s.history = [1, 2, 3, 4, 5, 6, 7].map((day) => ({ day, revenue: 900, riders: 30, sat: 70 }))
    s.content.gazette = [writeGazette(s, () => 0.5)!]
    const g = s.content.gazette[0]
    expect(canReply(s, g)).toHaveLength(2)
    expect(sendReply(s, 5)).toBe(false)
    expect(sendReply(s, 1)).toBe(true)
    expect(sendReply(s, 0)).toBe(false)
    expect(replied(s, g)).toBe(REPLIES[ADS.indexOf(g.ad)][1])
    expect(s.gems).toBe(gems + REPLY_GEMS)
  })
})

describe('objets posés au bord des pistes', () => {
  it('un jour sur deux, toujours près d’une piste ouverte, et la collection se complète', () => {
    const s = newGame()
    s.xp = 9000
    s.time = SURPRISE_HOUR
    s.totalDays = 4
    expect(surprise(s)).toBeNull()
    for (let d = 5; surprisesFound(s) < HERE.length && d < 60; d += 2) {
      s.totalDays = d
      s.time = SURPRISE_HOUR - 1
      expect(surprise(s)).toBeNull()
      s.time = SURPRISE_HOUR
      s.news = []
      announceSurprise(s)
      announceSurprise(s)
      expect(s.news).toHaveLength(1)
      const now = surprise(s)!
      expect(now.spot.x > 0 && now.spot.x < MAP.w && now.spot.y > 0 && now.spot.y < MAP.h).toBe(true)
      expect(pickSurprise(s, now.spot.x + 200, now.spot.y, 20)).toBeNull()
      expect(pickSurprise(s, now.spot.x, now.spot.y - 12, 20)?.first).toBe(true)
      expect(surprise(s)).toBeNull()
    }
    expect(surprisesFound(s)).toBe(HERE.length)
    for (const w of ['alpes', 'canyon', 'ile']) expect(SURPRISES.filter((x) => x.world === w), w).toHaveLength(4)
    for (const x of SURPRISES) expect(files.has(`/public/art/surprises/${x.id}.png`), x.id).toBe(true)
  })
  it('une fois tout trouvé, chaque objet revient à son tour, jamais deux fois en un mois', () => {
    const s = newGame()
    s.xp = 9000; s.time = SURPRISE_HOUR; s.totalDays = 101
    for (const x of HERE) s.content.counters['surprise:' + x.id] = 1
    const ids = HERE.map(() => { const id = surprise(s)!.item.id; s.totalDays += 2; return id })
    expect(new Set(ids).size).toBe(HERE.length)
  })
  it('tout est trouvé : douze étiquettes dans l’ordre, puis on repose les objets soi-même', () => {
    const s = newGame()
    s.xp = 9000
    s.time = SURPRISE_HOUR
    const pick = () => { s.totalDays += 2; const at = surprise(s)!.spot; return pickSurprise(s, at.x, at.y - 12, 20)! }
    s.totalDays = 3
    for (const x of HERE) s.content.counters['surprise:' + x.id] = 1
    s.content.counters['surprise:etiquettes'] = 0
    TAGS.forEach((x, i) => {
      expect(pick()).toMatchObject({ first: false, title: x.name, text: x.text, gems: i === TAGS.length - 1 ? TAG_LAST_GEMS : 1 })
      expect(tagsRead(s)).toBe(i + 1)
    })
    expect(s.content.journal[0].title).toBe(TAGS[11].name)
    for (const t of [...PLACED, PLACED[0]]) expect(pick()).toMatchObject({ text: t, gems: 1 })
    expect(tagsRead(s)).toBe(TAGS.length)
    for (const t of [...TAGS.map((x) => x.text), ...PLACED]) { expect(t.length, t).toBeLessThanOrEqual(215); expect(t).not.toMatch(/['"]/) }
  })
})

describe('fêtes du vrai calendrier', () => {
  it('un cadeau par jour réel du 15 décembre au 3 janvier, même en changeant d’année', () => {
    expect(giftIndex(new Date(2026, 11, 14, 23))).toBe(-1)
    expect(giftIndex(new Date(2026, 11, 15, 0, 5))).toBe(0)
    expect(GIFTS[giftIndex(new Date(2026, 11, 25))]).toMatch(/^Joyeux Noël/)
    expect(GIFTS[giftIndex(new Date(2027, 0, 1))]).toMatch(/^Bonne année/)
    expect(giftIndex(new Date(2027, 0, 3, 23))).toBe(GIFTS.length - 1)
    expect(giftIndex(new Date(2027, 0, 4))).toBe(-1)
    const s = newGame(), gems = s.gems, noel = new Date(2026, 11, 25, 9)
    expect(openGift(s, noel)).toMatchObject({ gems: giftGems(10), img: giftImg(10) })
    GIFTS.forEach((_, i) => expect(exists(giftImg(i)), giftImg(i)).toBe(true))
    expect(openGift(s, new Date(2026, 11, 25, 22))).toBeNull()
    expect(openGift(s, new Date(2026, 11, 26))).toBeTruthy()
    expect(s.gems).toBe(gems + giftGems(10) + giftGems(11))
  })
  it('le Père Noël secret : un paquet de plus par jour, les retards se rattrapent, et tout recommence l’hiver suivant', () => {
    expect([PARCELS.length, giftIndex(new Date(2026, 11, 22))]).toEqual([SANTA_DAYS, SANTA_FIRST])
    expect(exists('noel/hotte')).toBe(true)
    PARCELS.forEach((p, i) => {
      expect(exists(parcelImg(i)), parcelImg(i)).toBe(true)
      expect(new Set(suspects(i)).size).toBe(3)
      for (const id of suspects(i)) { expect(STAFF[id], id).toBeTruthy(); expect(exists('gerants/' + id), id).toBe(true); expect(STAFF[id]!.name).not.toBe(p.to) }
      for (const t of [p.label, p.back]) { expect(t.length, t).toBeLessThanOrEqual(150); expect(t).not.toMatch(/['"]/) }
    })
    const s = newGame(), gems = s.gems, d = (day: number, month = 11, year = 2026) => new Date(year, month, day, 12)
    s.totalDays = 5
    expect([santaOut(d(21)), santaNext(s, d(21)), santaOut(d(22)), santaOut(d(3, 0, 2027)), santaOut(d(4, 0, 2027))]).toEqual([0, -1, 1, 13, 0])
    expect(guessSanta(s, d(22), 'cafe')).toMatchObject({ ok: false, from: 'boutique', gems: SANTA_GEMS.second })
    expect(guessSanta(s, d(22), 'boutique')).toBeNull()
    expect(guessSanta(s, d(24), 'caisse')).toBeNull() // pas sur la liste de ce paquet
    for (let i = 1; i < 13; i++) expect(guessSanta(s, d(3, 0, 2027), PARCELS[i].from ?? 'snack')!.ok).toBe(true)
    expect([santaDone(s, d(3, 0, 2027)), santaNext(s, d(3, 0, 2027))]).toEqual([13, -1])
    expect(s.gems - gems).toBe(SANTA_GEMS.second + 11 * SANTA_GEMS.first + SANTA_GEMS.last)
    expect(santaNext(s, d(22, 11, 2027))).toBe(0)
  })
  it('Pâques et Mardi gras tombent le bon jour', () => {
    // dates publiées : 5 avril 2026, 28 mars 2027, 16 avril 2028 ; Mardi gras les 17, 9 et 29 février
    const is = (y: number, m: number, d: number) => holidayOf(new Date(y, m - 1, d, 12))?.name
    expect([is(2026, 4, 5), is(2027, 3, 28), is(2028, 4, 16)]).toEqual(Array(3).fill('Joyeuses Pâques'))
    expect([is(2026, 2, 17), is(2027, 2, 9), is(2028, 2, 29)]).toEqual(Array(3).fill('C’est Mardi gras'))
    expect(is(2027, 3, 29)).toBe('Le lundi du chocolat')
    for (const m of MOVABLE) expect(files.has(`/public/art/${m.img}.png`), m.name).toBe(true)
    const all = [...HOLIDAYS, ...MOVABLE]
    expect(new Set(all.flatMap((h) => [h.name, h.text])).size).toBe(all.length * 2)
    for (const h of all) { expect(h.text.length, h.text).toBeLessThanOrEqual(130); expect(h.text + h.name).not.toMatch(/['"]/) }
  })
  it('l’album garde les fêtes dans l’ordre de l’année, avec la première année où on les a vécues', () => {
    const s = newGame(), page = ALBUM.find((p) => p.id === 'calendrier')!
    s.totalDays = 5
    expect(page.items).toHaveLength(HOLIDAYS.length + MOVABLE.length)
    expect(page.items[0].hint).toBe('6 janvier')
    for (const i of page.items) expect(i.hint, i.name).toBeTruthy()
    for (const y of [2027, 2028]) for (let d = 0; d < 366; d++) { greetDate(s, new Date(y, 0, 1 + d, 12)); s.news = [] }
    expect(pageCount(s, page)).toBe(page.items.length)
    const again = deserialize(serialize(s))!, back = page.items[0].back as (g: typeof s) => string
    expect(pageCount(again, page)).toBe(page.items.length)
    expect(back(again)).toContain('en 2027')
    const t = newGame()
    t.totalDays = 5
    greetDate(t, new Date(2027, 6, 14, 12))
    greetDate(t, new Date(2027, 6, 20, 12))
    expect(t.news.map((n) => n!.text.includes('album'))).toEqual([true, false])
    expect(pageCount(t, page)).toBe(2)
  })
  it('chaque date se fête une seule fois, jamais pendant les premiers jours, et a son image', () => {
    const s = newGame(), day = new Date(2027, 5, 21, 12)
    expect(greetDate(s, day)).toBe(false)
    s.totalDays = 5
    expect(greetDate(s, day)).toBe(true)
    expect(greetDate(s, day)).toBe(false)
    expect(greetDate(s, new Date(2027, 5, 22))).toBe(false)
    expect(greetDate(s, new Date(2028, 5, 21))).toBe(true)
    for (const h of HOLIDAYS) {
      expect(files.has(`/public/art/${h.img}.png`), h.name).toBe(true)
      expect(holidayOf(new Date(2027, h.month - 1, h.day))).toBe(h)
      expect(giftIndex(new Date(2027, h.month - 1, h.day))).toBe(-1)
    }
    for (const w of WORLDS) expect(files.has(`/public/art/noel/${w.id}.png`), w.id).toBe(true)
  })
})

describe('minibus du club', () => {
  const ready = () => { const s = newGame(); s.xp = 9000; s.totalDays = 10; tickTrips(s); s.news = []; return s }
  it('part, revient au bon jour, et le bon bagage rapporte plus', () => {
    const s = ready(), gems = s.gems, trip = offers(s)[0]
    expect(readyToGo(newGame())).toBe(false)
    expect(sendBus(s, trip.id, trip.bag)).toBe(true)
    expect(sendBus(s, offers(s)[1].id, 'pluie')).toBe(false)
    expect(away(s)).toEqual({ trip, left: trip.days })
    for (let i = 1; i < trip.days; i++) { s.totalDays++; tickTrips(s); expect(s.news).toHaveLength(0) }
    s.totalDays++
    tickTrips(s)
    expect(s.news).toHaveLength(1)
    expect(away(s)).toBeNull()
    expect(readyToGo(s)).toBe(false) // on défait les sacs
    expect(s.gems - gems).toBe(GOOD_BAG_GEMS + FIRST_TRIP_GEMS)
    expect(s.content.effects).toHaveLength(1)
    s.totalDays++
    const bad = offers(s)[0], before = s.gems
    expect(bad.id).not.toBe(trip.id)
    expect(sendBus(s, bad.id, BAGS.find((b) => b.id !== bad.bag)!.id)).toBe(true)
    s.totalDays += bad.days
    tickTrips(s)
    expect(s.gems - before).toBe(BAD_BAG_GEMS + FIRST_TRIP_GEMS)
    expect(tripRank(s, bad.id)).toBe(1)
  })
  it('les avis sur une visite citent une décision qui existe', () => {
    const s = ready(), reviews = REVIEW_TEMPLATES.filter((r) => /^w-(bonnet|mouton|capitaine|coucou|sirop)$/.test(r.id))
    expect(reviews.filter((r) => r.when(s))).toHaveLength(0)
    for (const d of TRIP_DILEMMAS) s.content.seen[d.id] = 1
    expect(reviews.filter((r) => r.when(s))).toHaveLength(5)
  })
  it('un voyage réussi amène une visite de retour, une seule fois par destination', () => {
    expect(TRIP_DILEMMAS.map((d) => d.trip)).toEqual(TRIPS.map((t) => t.id))
    const s = ready(), trip = offers(s)[0]
    const go = (bag: string) => { s.content.counters['voyage:no'] = TRIPS.indexOf(trip) + 1; s.content.counters['voyage:bagage'] = BAGS.findIndex((b) => b.id === bag); s.content.counters['voyage:retour'] = s.totalDays; tickTrips(s) }
    const visits = () => s.content.followUps.filter((f) => f.id === 'visite-' + trip.id).length
    go(BAGS.find((b) => b.id !== trip.bag)!.id)
    expect(visits()).toBe(0)
    go(trip.bag)
    expect(visits()).toBe(1)
    go(trip.bag)
    expect(visits()).toBe(1)
  })
  it('une destination réussie se revisite avec une autre histoire et un autre bagage, une fois sur deux', () => {
    expect(Object.keys(BACK).sort()).toEqual(TRIPS.map((t) => t.id).sort())
    for (const t of TRIPS) {
      const b = BACK[t.id]
      expect(b.bag, t.id).not.toBe(t.bag)
      expect(b.hint.length, b.hint).toBeLessThanOrEqual(120)
      for (const x of [b.good, b.bad]) expect(x.length, x).toBeLessThanOrEqual(170)
    }
    const s = ready()
    for (const t of TRIPS) s.content.counters['voyage:vu-' + t.id] = 2
    const hints: string[] = []
    for (let n = 0; n < 3; n++) {
      s.content.counters['voyage:departs'] = 0; s.totalDays += 2
      const trip = offers(s)[0]
      hints.push(trip.hint)
      expect(sendBus(s, trip.id, trip.bag)).toBe(true)
      expect(away(s)!.trip).toEqual(trip)
      s.totalDays += trip.days; tickTrips(s)
      expect(lastTrip(s)).toEqual({ trip, good: true })
      expect(s.news.pop()!.text).toContain(trip.good.slice(0, 30))
    }
    expect(hints).toEqual([BACK.vosges.hint, TRIPS[0].hint, BACK.vosges.hint])
  })
  it('toutes les destinations se visitent, chacune avec son image ; un numéro abîmé ne bloque rien', () => {
    const s = ready()
    for (let n = 0; n < TRIPS.length; n++) {
      const t = offers(s)[0]
      expect(sendBus(s, t.id, t.bag)).toBe(true)
      s.totalDays += t.days
      tickTrips(s)
      s.totalDays++
    }
    expect(tripsSeen(s)).toBe(TRIPS.length)
    expect(offers(s)).toHaveLength(3)
    for (const t of TRIPS) expect(files.has(`/public/art/voyages/${t.id}.png`), t.id).toBe(true)
    for (const bad of [NaN, -3, 1e9]) {
      const x = ready()
      x.content.counters['voyage:no'] = 2
      x.content.counters['voyage:retour'] = bad
      tickTrips(x)
      expect(away(x)).toBeNull()
    }
  })
})

describe('récits des éléments de piste', () => {
  it('chaque récit attend son élément, posé sur une piste ouverte', () => {
    const start = TRAIL_DILEMMAS.filter((d) => !d.followUp)
    for (const d of start) {
      const el = ELEMENTS.find((e) => e.id === d.element)
      expect(el, d.id).toBeTruthy()
      const s = newGame()
      s.xp = 1e6
      const p = PISTES.find((x) => el!.levels.includes(x.level))!
      s.pistes[p.id].slots = s.pistes[p.id].slots.map(() => null)
      const local = { ...d, world: undefined }
      expect(eligible(s, local), d.id).toBe(false)
      s.pistes[p.id].slots[0] = d.element!
      s.pistes[p.id].open = false
      expect(eligible(s, local), d.id).toBe(false)
      s.pistes[p.id].open = true
      expect(eligible(s, local), d.id).toBe(true)
    }
  })
})

describe('place des histoires', () => {
  it('une histoire du parc passe entre deux demandes qui peuvent attendre', () => {
    const waiting = DILEMMAS.filter((d) => d.group).slice(0, 4)
    const s = newGame()
    s.totalDays = 10
    s.content.followUps = waiting.map((d) => ({ id: d.id, day: 1 }))
    const kinds: boolean[] = []
    for (let i = 0; i < 60 && kinds.length < 6; i++) {
      s.totalDays += 2
      planDilemma(s)
      if (!s.content.dilemmaNext) continue
      const d = dilemmaById(s.content.dilemmaNext)!
      kinds.push(!!d.group)
      s.content.seen[d.id] = s.totalDays
      s.content.lastDilemma = s.totalDays
      s.content.followUps = s.content.followUps.filter((f) => dilemmaById(f.id)!.group)
    }
    expect(kinds).toEqual([true, false, true, false, true, false])
  })
})

describe('vente du parc', () => {
  it('chaque gérant a son au revoir, chaque repreneur son mot, et le repreneur annoncé reçoit les clés', () => {
    expect(Object.keys(FAREWELL).sort()).toEqual(Object.keys(STAFF).sort())
    expect(KEYS).toHaveLength(HEIRS.length)
    const s = newGame()
    expect(goodbyes(s)).toEqual([])
    for (const id of ['caisse', 'cafe', 'snack', 'atelier'] as const) s.buildings[id].manager = true
    s.buildings.atelier.mlv = 3
    expect(goodbyes(s)).toHaveLength(3)
    expect(goodbyes(s)[0]).toMatchObject({ id: 'atelier', follows: false })
    s.prestige.talents.equipe = 1
    expect(goodbyes(s).filter((g) => g.follows).map((g) => g.id)).toEqual(['caisse'])
    for (let i = 0; i < 8; i++) {
      const heir = nextHeir(s)
      s.prestige.count++
      s.news = []
      handKeys(s)
      expect(s.news[0].title).toContain(heir.name)
    }
  })
})

describe('titres des trophées', () => {
  it('un titre unique et une phrase par palier', () => {
    expect(Object.keys(TROPHY_TITLES).sort()).toEqual(TROPHIES.map((t) => t.id).sort())
    for (const t of TROPHIES) expect(TROPHY_TITLES[t.id].tiers, t.id).toHaveLength(t.tiers.length)
    const all = Object.values(TROPHY_TITLES).flatMap((t) => t.tiers)
    expect(new Set(all.map((x) => x[0])).size).toBe(all.length)
    for (const [name, line] of all) { expect(name.length).toBeLessThanOrEqual(34); expect(line.length).toBeGreaterThan(10) }
    for (const t of Object.values(TROPHY_TITLES)) expect(files.has(img(t.img)), t.img).toBe(true)
    expect(trophyTitle('riders', 0)).toBeUndefined()
  })
})

describe('bulletin et caisse', () => {
  it('chaque montagne a son bulletin pour chaque temps, et la caisse suit le prix', () => {
    const lines = Object.values(BULLETIN).flatMap((p) => Object.values(p.says).flatMap((w) => { expect(files.has(img(w.img)), w.img).toBe(true); return w.lines }))
    const more = [...Object.values(MORE_BULLETIN).flatMap((x) => Object.values(x).flat()), ...Object.values(MORE_TILL).flat()]
    expect(new Set([...lines, ...more]).size).toBe(36 + 36 + 12)
    for (const t of more) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame()
    for (const w of Object.keys(WEATHER) as (keyof typeof WEATHER)[]) { s.forecast = w; const all = [...BULLETIN.ile.says[w].lines, ...MORE_BULLETIN.ile[w]]; expect(new Set(all.map((_, i) => { s.totalDays = i; return bulletin(s, 'ile').line }))).toEqual(new Set(all)) }
    const fair = sim.fairPrice(s)
    for (const [d, mood] of [[-6, 'bas'], [0, 'juste'], [6, 'haut']] as const) { s.price = fair + d; expect(priceMood(s)).toBe(mood); expect([...TILL_TALK[mood], ...MORE_TILL[mood]]).toContain(tillTalk(s)) }
  })
})

describe('phrases des combos', () => {
  it('chaque combo a la sienne', () => {
    expect(Object.keys(COMBO_LINES).sort()).toEqual(COMBOS.map((c) => c.name).sort())
    expect(new Set(Object.values(COMBO_LINES)).size).toBe(COMBOS.length)
    expect(comboLine(['Variété', 'Flow parfait'])).toBe(COMBO_LINES['Flow parfait'])
    expect(comboLine(['Variété'])).toBeUndefined()
  })
})

describe('surnoms des bâtiments', () => {
  it('chaque bâtiment a quatre surnoms, et le nouveau est annoncé une seule fois', () => {
    expect(Object.keys(HOUSE_NAMES).sort()).toEqual(Object.keys(BUILDINGS).sort())
    const all = Object.values(HOUSE_NAMES).flat()
    expect(new Set(all).size).toBe(all.length)
    for (const id of Object.keys(HOUSE_NAMES) as (keyof typeof HOUSE_NAMES)[]) {
      const s = newGame()
      s.news = []
      expect(houseStage(s, id)).toBe(0)
      for (const u of BUILDINGS[id].upgrades) while (s.buildings[id].levels[u.id] < u.costs.length) {
        const before = houseStage(s, id)
        s.buildings[id].levels[u.id]++
        noteHouse(s, id, before)
      }
      expect(s.news.map((n) => n.title), id).toEqual(HOUSE_NAMES[id].slice(1).map((n) => `« ${n} »`))
      expect(houseName(s, id)).toBe(HOUSE_NAMES[id][3])
    }
  })
})

describe('premiers jours ailleurs', () => {
  it('chaque montagne raconte ses propres débuts', () => {
    for (const w of Object.values(ELSEWHERE)) {
      expect(Object.keys(w).sort()).toEqual(FIRST_MOMENTS.map((m) => m.id).sort())
      for (const m of Object.values(w)) expect(files.has(img(m.img)), m.img).toBe(true)
    }
    for (const m of NEW_PARK) expect(files.has(img(m.img)), m.img).toBe(true)
  })
  it('un parc relancé a trois moments, différents du précédent, puis se tait', () => {
    const play = (count: number) => {
      const s = newGame()
      s.prestige.count = count
      s.totalDays = 40
      for (s.time = 9 * 60; s.time < 20 * 60; s.time += 5) firstDays(s)
      const n = s.news.length
      s.day = FIRST_DAYS + 1
      s.content.flags = {}
      s.content.counters = {}
      firstDays(s)
      expect(s.news).toHaveLength(n)
      return s.news.map((x) => x.title)
    }
    expect(play(1)).toHaveLength(3)
    expect(new Set([1, 2, 3, 4, 5].flatMap(play)).size).toBe(NEW_PARK.length)
    expect(play(6)).toEqual(play(1)) // cinq séries avant la première redite
  })
})

describe('textes de chaque montagne', () => {
  it('les excuses du canyon et de l’île remplacent les mêmes, avec leur scène', () => {
    const ids = EXCUSES.map((x) => x.id)
    for (const w of Object.values(LOCAL_EXCUSES)) for (const [id, x] of Object.entries(w)) {
      expect(ids).toContain(id)
      expect(files.has(img('histoires/' + x.img)), x.img).toBe(true)
    }
    for (const lines of Object.values(PLACE)) expect(new Set(lines).size).toBe(10)
  })
})

describe('mots des objectifs', () => {
  it('chaque objectif a le sien, assez court pour être lu en passant', () => {
    expect(Object.keys(BRAVOS)).toEqual(expect.arrayContaining(ALL_OBJECTIVES.map((o) => o.id)))
    const lines = Object.values(BRAVOS)
    expect(new Set(lines).size).toBe(lines.length)
    for (const l of lines) expect(l.length, l).toBeLessThanOrEqual(100)
  })
})

describe('petits gestes', () => {
  it('chaque geste a sa phrase, stable quelques secondes', () => {
    const lines = Object.values(GESTURES).flat()
    expect(new Set(lines).size).toBe(lines.length)
    for (const l of lines) expect(l.length, l).toBeLessThanOrEqual(90)
    expect(Object.keys(TALENT_LINES).sort()).toEqual(TALENTS.map((t) => t.id).sort())
    expect(Object.keys(PERK_LINES).sort()).toEqual(GEM_PERKS.map((p) => p.id).sort())
    for (const e of ELEMENTS) expect(GESTURES[elementGesture(e.id)], e.id).toBeTruthy()
    for (const b of Object.values(BUILDINGS)) for (const u of b.upgrades) expect(gesture(upgradeGesture(u.id))).toBeTruthy()
    // agrandir un coffre ne change aucun prix, et les gestes les plus fréquents ont de quoi varier
    expect([upgradeGesture('caisse'), upgradeGesture('coffre'), upgradeGesture('tarif'), upgradeGesture('campagnes')]).toEqual(['tiroir', 'tiroir', 'prix', 'cote'])
    for (const g of ['places', 'prix', 'rythme', 'soin'] as const) expect(new Set(GESTURES[g]).size).toBeGreaterThanOrEqual(9)
    expect(gesture('repare', 10000)).toBe(gesture('repare', 14000))
    expect(gesture('repare', 10000)).not.toBe(gesture('repare', 15000))
  })
})

describe('défis de terrain', () => {
  it('ne sont tirés que s’ils sont faisables, et se gagnent par le geste', () => {
    const def = (id: string) => DAILIES.find((d) => d.id === id)!
    const s = newGame()
    s.totalDays = 1
    for (const id of ['bonjour', 'cliche', 'trouvaille', 'mascotte', 'lecon', 'chez-cafe', 'chez-snack', 'chez-boutique']) expect(def(id).when!(s), id).toBe(false)
    s.totalDays = 11
    s.xp = LEVEL_XP[4]
    s.content.flags.mascotte = true
    s.buildings.cafe.lastDayRevenue = 500
    for (const id of ['bonjour', 'cliche', 'trouvaille', 'mascotte', 'lecon', 'chez-cafe']) expect(def(id).when!(s), id).toBe(true)
    expect(def('chez-cafe').target(s)).toBe(560)
    const start = (id: string) => { s.daily = { id, target: def(id).target(s), claimed: false, done: false, day: s.totalDays, from: def(id).from?.(s) } }
    const wins = (id: string, act: () => void) => { start(id); checkDaily(s); expect(s.daily!.done, id).toBe(false); act(); checkDaily(s); expect(s.daily!.done, id).toBe(true) }
    wins('bonjour', () => { s.content.counters.saluts = (s.content.counters.saluts ?? 0) + def('bonjour').target(s) })
    wins('cliche', () => { const x = sighting(s)!.spot; snapAnimal(s, x.x, x.y - 14, 30) })
    wins('trouvaille', () => { s.time = SURPRISE_HOUR; const x = surprise(s)!.spot; pickSurprise(s, x.x, x.y - 12, 30) })
    wins('mascotte', () => careDog(s, 'jouer'))
    wins('lecon', () => teach(s, 0))
    wins('chez-cafe', () => { s.buildings.cafe.todayRevenue = 600 })
  })
})

describe('paroles de stars', () => {
  it('chaque star a sa voix, courte et à elle', () => {
    expect(Object.keys(STAR_TALK).sort()).toEqual(STARS.map((x) => x.id).sort())
    const all = Object.values(STAR_TALK).flatMap((t) => [t.hello, ...t.lines])
    expect(new Set(all).size).toBe(all.length)
    for (const t of Object.values(STAR_TALK)) {
      expect(t.lines.length).toBeGreaterThanOrEqual(5)
      for (const l of [t.hello, ...t.lines]) { expect(l.length, l).toBeLessThanOrEqual(130); expect(l, l).not.toMatch(/sapin|vache|neige/i) }
    }
  })
  it('un seul bonjour récompensé par visite', () => {
    const s = newGame()
    const gems = s.gems
    expect(meetStar(s, 'star2')).toEqual({ again: false, text: STAR_TALK.star2.hello })
    expect(meetStar(s, 'star2')).toBeNull()
    expect(s.gems).toBe(gems + STAR_GEMS)
    s.totalDays += 9
    expect(meetStar(s, 'star2')!.again).toBe(true)
    expect(s.gems).toBe(gems + 2 * STAR_GEMS)
  })
})

describe('les stars parlent les unes des autres', () => {
  const name = (id: string) => STARS.find((x) => x.id === id)!.name
  it('trois mots chacune, sur des stars nommées, et personne n’est oublié', () => {
    expect(Object.keys(STAR_FRIENDS).sort()).toEqual(STARS.map((x) => x.id).sort())
    const all = Object.entries(STAR_FRIENDS).flatMap(([id, l]) => l.map(([who, text]) => ({ id, who, text })))
    expect(new Set(all.map((x) => x.text)).size).toBe(STARS.length * 3)
    for (const x of all) {
      expect(x.who).not.toBe(x.id)
      expect(name(x.who).split(' ').some((n) => x.text.includes(n)), x.text).toBe(true)
      expect(x.text.length, x.text).toBeLessThanOrEqual(130); expect(x.text).not.toMatch(/['"]|sapin|vache|neige|forêt|vallée|marmotte/i)
    }
    for (const x of STARS) expect(all.filter((y) => y.who === x.id).length, x.name).toBeGreaterThanOrEqual(2)
  })
  it('seulement de celles que le parc a reçues, et chaque visite commence plus loin', () => {
    const s = newGame()
    s.stars.star13 = { visits: 1 }
    expect([...starWords(s, 'star13')].sort()).toEqual([...STAR_TALK.star13.lines].sort())
    for (const x of STARS) s.stars[x.id] = { visits: 1 }
    for (const x of STARS) expect(new Set(starWords(s, x.id)).size).toBe(STAR_TALK[x.id].lines.length + 3)
    expect(new Set([1, 2, 3, 4].map((visits) => { s.stars.star13 = { visits }; return starWords(s, 'star13')[0] })).size).toBe(4)
    s.stars.star13 = { visits: NaN }
    expect(starWords(s, 'star13')[0]).toBe(STAR_TALK.star13.lines[0])
  })
})

describe('les stars loin des Alpes', () => {
  it('chacune a un bonjour et deux remarques par pays, tous différents', () => {
    const all: string[] = []
    for (const world of ['canyon', 'ile'] as const) {
      expect(Object.keys(STAR_HERE[world]).sort()).toEqual(STARS.map((x) => x.id).sort())
      for (const h of Object.values(STAR_HERE[world])) all.push(h.hello, ...h.lines)
    }
    expect(new Set([...all, ...Object.values(STAR_TALK).flatMap((t) => [t.hello, ...t.lines])]).size).toBe(all.length + STARS.length * 6)
    for (const t of all) { expect(t.length, t).toBeLessThanOrEqual(130); expect(t).not.toMatch(/['"]|sapin|vache|neige|forêt|vallée|marmotte/i) }
    expect(starHere('alpes', 'star1')).toBeNull()
  })
})

describe('paroles de la foule', () => {
  it('chaque groupe a six phrases, chaque service et chaque envie quatre, sans doublon', () => {
    expect(Object.keys(GROUP_LINES).sort()).toEqual(GROUPS.map((g) => g.id).sort())
    for (const g of GROUPS) for (const n of g.needs) expect(WANTS[n], n).toBeDefined()
    for (const l of Object.values(GROUP_LINES)) expect(l.length).toBeGreaterThanOrEqual(6)
    for (const l of [...Object.values(AT_SERVICE), ...Object.values(WANTS)]) expect(l!.length).toBeGreaterThanOrEqual(4)
    const all = [GROUP_LINES, AT_SERVICE, WANTS].flatMap((x) => Object.values(x).flat() as string[])
    expect(new Set(all).size).toBe(all.length)
    for (const l of all) expect(l.length, l).toBeLessThanOrEqual(100)
  })
  it('deux voisins du même groupe ne disent pas la même chose', () => {
    expect(from(GROUP_LINES.colonie, { id: 7 })[0]).not.toBe(from(GROUP_LINES.colonie, { id: 8 })[0])
  })
})

describe('coureurs sur la carte', () => {
  it('chaque coureur a son bonjour et trois phrases à lui', () => {
    expect(Object.keys(RACER_TALK).sort()).toEqual(AUTOGRAPHS.map((a) => a.id).sort())
    const all = Object.values(RACER_TALK).flatMap((t) => [t.hello, ...t.lines])
    expect(new Set(all).size).toBe(all.length)
    for (const t of Object.values(RACER_TALK)) expect(t.lines).toHaveLength(3)
    for (const l of all) expect(l.length, l).toBeLessThanOrEqual(125)
  })
  it('on fait connaissance une seule fois, et les coureurs d’une course sont tous différents', () => {
    const s = newGame(), gems = s.gems
    const r = { id: 21, pro: true } as Rider
    expect(meetRacer(s, r)).toBe(RACER_TALK[racerOf(r).id].hello)
    expect(meetRacer(s, r)).toBeNull()
    expect([s.gems - gems, racersMet(s)]).toEqual([1, 1])
    expect(new Set([...Array(12)].map((_, i) => racerOf({ id: 40 + i }).name)).size).toBe(12)
  })
})

describe('variété des pensées', () => {
  it('vingt riders au même endroit disent au moins huit choses différentes, sans se répéter', () => {
    const s = newGame()
    for (const [phase, weather] of [['queueCaisse', 'soleil'], ['toLift', 'soleil'], ['toParking', 'pluie'], ['riding', 'pluie']] as const) {
      s.weather = weather
      const said = [...Array(20)].map((_, i) => thoughtsOf(s, { id: i, phase, needs: [], sat: 70, kind: 'confirme' } as unknown as Rider))
      expect(new Set(said.map((l) => l[0])).size, phase).toBeGreaterThanOrEqual(8)
      for (const l of said) expect(new Set(l).size).toBe(l.length)
    }
    const down = [...Array(8)].map((_, i) => thoughtsOf(s, { id: i, phase: 'riding', down: 3, needs: [], sat: 70 } as unknown as Rider)[0])
    expect(new Set(down).size).toBe(8)
  })
})

describe('habitués', () => {
  it('six histoires de cinq chapitres, avec leur image', () => {
    const all = [REGULARS, CANYON_REGULARS, ISLE_REGULARS]
    for (const l of all) expect([l.length, new Set(l.map((x) => x.skin)).size]).toEqual([6, 6])
    expect(new Set(all.flat().map((x) => x.id)).size).toBe(18)
    for (const x of all.flat()) {
      expect(x.chapters).toHaveLength(5)
      expect(x.after).toHaveLength(3)
      expect(files, x.id).toContain(img(x.img))
      for (const c of x.chapters) { expect(c.length, c).toBeLessThanOrEqual(190); expect(c, c).not.toMatch(/sapin|vache|neige/i) }
    }
  })
  it('présenté une fois par jour au plus, et autrement la deuxième fois', () => {
    const s = newGame()
    const visitor = (id: number) => { s.riders = []; const r = { id, phase: 'toCaisse', needs: [], runsLeft: 1 } as unknown as Rider; s.riders.push(r); welcomeRegular(s, r) }
    s.time = REGULAR_HOUR
    s.totalDays = REGULAR_FROM
    s.news = []
    visitor(1)
    visitor(2)
    expect(s.news).toHaveLength(1)
    const who = regularToday(s)!
    for (let d = 0; d < 40; d++) { s.totalDays++; if (regularToday(s)!.id === who.id) visitor(3) }
    const told = s.news.filter((n) => n.title.includes(who.name))
    expect(told.map((n) => n.title)).toEqual([`Un visage à connaître : ${who.name}`, `Revoilà ${who.name}`])
  })
  it('un seul par jour, un chapitre par rencontre, toutes les histoires finies en trente jours', () => {
    const s = newGame()
    const visitor = (id: number) => { const r = { id, phase: 'toCaisse', needs: ['faim'], runsLeft: 1 } as unknown as Rider; s.riders.push(r); welcomeRegular(s, r); return r }
    s.time = REGULAR_HOUR
    s.totalDays = REGULAR_FROM - 1
    expect(visitor(1).regular).toBeUndefined()
    for (let d = 0; d < 30; d++) {
      s.totalDays = REGULAR_FROM + d
      s.riders = []
      const a = visitor(10), b = visitor(11)
      expect(a.regular, `jour ${d}`).toBeDefined()
      expect(b.regular).toBeUndefined()
      expect(talkRegular(s, b)).toBeNull()
      expect(talkRegular(s, a)!.text).toBeTruthy()
      expect(talkRegular(s, a)).toBeNull()
      expect(visitor(12).regular).toBeUndefined()
    }
    for (const x of REGULARS) expect([chaptersOf(s, x.id), storyDone(s, x)]).toEqual([5, true])
    const said = new Set<string>(), gems = s.gems
    for (let d = 0; d < 18; d++) {
      s.totalDays++
      s.riders = []
      const t = talkRegular(s, visitor(20))!
      expect(t.chapter).toBe(0)
      said.add(t.text)
    }
    expect([said.size, s.gems - gems]).toEqual([18, 18]) // leurs dix-huit mots d’après, sans répétition
  })
})

describe('petits mots des habitués', () => {
  it('sur chaque montagne : deux mots écrits et deux reçus par chacun, sans nommer personne', () => {
    for (const [w, list] of Object.entries(ALL_NOTES)) {
      expect(list).toHaveLength(12)
      const people = [...new Set(list.map((n) => n.from))]
      expect(people, w).toHaveLength(6)
      for (const id of people) {
        expect([list.filter((n) => n.from === id).length, list.filter((n) => n.to === id).length], id).toEqual([2, 2])
        for (const n of list) expect(n.text.toLowerCase().includes(n.to), n.text).toBe(false)
      }
      for (const n of list) {
        expect(n.from).not.toBe(n.to)
        expect(n.text.length, n.text).toBeLessThanOrEqual(130)
        expect(n.back.length, n.back).toBeLessThanOrEqual(130)
        expect(n.text + n.back).not.toMatch(/['"«»]/)
      }
      expect(exists(NOTES_END[w as 'alpes'].img)).toBe(true)
    }
    MOTS.forEach((n, i) => {
      const ids = noteChoices(i).map((x) => x.id)
      expect(new Set(ids).size, `mot ${i}`).toBe(3)
      expect(ids).toContain(n.to); expect(ids).not.toContain(n.from)
    })
    for (const at of [0, 1, 2]) expect(MOTS.filter((n, i) => noteChoices(i)[at].id === n.to).length).toBeGreaterThanOrEqual(2)
  })
  it('après les six histoires : un par jour, puis la table des six, puis les mots d’après', () => {
    const s = newGame()
    s.totalDays = 40
    for (const x of REGULARS.slice(1)) s.content.counters['habitue:' + x.id] = 5
    expect(noteToday(s)).toBe(-1)
    s.content.counters['habitue:' + REGULARS[0].id] = 5
    const start = s.gems
    for (let d = 0; d < 12; d++, s.totalDays++) {
      const i = noteToday(s)
      expect(MOTS[i].from).toBe(regularToday(s)!.id)
      const right = MOTS[i].to, id = d ? right : noteChoices(i).find((x) => x.id !== right)!.id
      const r = deliver(s, i, id)!
      expect([r.ok, r.end, noteSent(s, i)]).toEqual([d > 0, d === 11, true])
      expect(deliver(s, i, right)).toBeNull()
      expect(noteToday(s)).toBe(-1)
    }
    expect([notesSent(s), s.gems - start]).toEqual([12, NOTE_MISS_GEMS + 11 * NOTE_GEMS + NOTES_END_GEMS])
    expect(s.content.journal[0].title).toBe(NOTES_END.alpes.title)
    expect([noteToday(s), regularToday(s)]).not.toContain(null)
    expect(noteToday(s)).toBe(-1)
  })
})

describe('questions des visiteurs', () => {
  it('trois réponses différentes, dont une seule bonne, même dans un parc neuf', () => {
    const s = newGame(), full = newGame()
    for (const p of PISTES) { full.pistes[p.id].open = true }
    full.content.flags.mascotte = true
    for (const i of ASK_IMGS) expect(files).toContain(img(i))
    expect(ASK_IMGS).toContain(askImg(s))
    full.buildings.caisse.manager = true
    const every = [...new Set([...ASKS, ...ALL_MORE])]
    expect(new Set(every.map((a) => a.id)).size).toBe(every.length)
    for (const w of ['alpes', 'canyon', 'ile']) expect(ALL_MORE.filter((a) => a.world === w)).toHaveLength(3)
    for (const w of [s, full]) for (const a of every) {
      const b = a.build(w)
      if (!b) continue
      expect(new Set([b.ok, ...b.no]).size, a.id).toBe(3)
      for (const t of [a.text, a.yes, a.miss]) expect(t.length, t).toBeLessThanOrEqual(130)
      for (const t of [b.ok, ...b.no]) expect(t.length, t).toBeLessThanOrEqual(62)
    }
    expect(ASKS.find((a) => a.id === 'debut')!.build(full)!.ok).toBe(PISTES.find((p) => p.level === 'verte')!.name)
    expect(ASKS.find((a) => a.id === 'dure')!.build(full)!.ok).toBe(PISTES.find((p) => p.level === 'noire')!.name)
  })
  it('un visiteur par après-midi, une réponse par jour, sans reposer la même question avant d’avoir fait le tour', () => {
    const s = newGame(), seen: string[] = []
    const r = { id: 1, phase: 'toCaisse', needs: [], runsLeft: 1 } as unknown as Rider
    s.totalDays = ASK_FROM; s.time = ASK_HOUR - 1
    welcomeAsker(s, r)
    expect(isAsking(s, r)).toBe(false)
    s.time = ASK_HOUR
    welcomeAsker(s, r)
    expect(isAsking(s, r)).toBe(true)
    const pool = ASKS.filter((a) => a.build(s)).length, gems = s.gems
    for (let i = 0; i < pool; i++) {
      const q = question(s), right = ASKS.find((a) => a.id === q.id)!.build(s)!.ok
      seen.push(q.id)
      expect(answer(s, q, q.options.indexOf(right))!.good).toBe(true)
      expect([askToday(s), answer(s, q, 0)]).toEqual([false, null])
      s.totalDays++
    }
    expect(new Set(seen).size).toBe(pool)
    expect([wellTold(s), s.gems - gems]).toEqual([pool, pool * ASK_GEMS])
    const q = question(s), bad = q.options.findIndex((o) => o !== ASKS.find((a) => a.id === q.id)!.build(s)!.ok)
    expect(answer(s, q, bad)!.good).toBe(false)
    expect(wellTold(s)).toBe(pool)
  })
})

describe('photos de groupe', () => {
  it('trois légendes par groupe, toutes différentes', () => {
    expect(Object.keys(GROUP_PHOTOS).sort()).toEqual(GROUPS.map((g) => g.id).sort())
    const all = Object.values(GROUP_PHOTOS).flat()
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(125)
  })
  it('une photo par visite, trois en tout, et un seul membre fait signe', () => {
    const s = newGame(), gems = s.gems, hour = GROUPS.find((g) => g.id === 'club')!.hour * 60
    const [a, b] = [1, 2].map((id) => ({ id, book: 5, phase: 'riding' }) as unknown as Rider)
    s.riders = [a, b]
    for (let d = 1; d <= 4; d++) {
      s.totalDays = d
      s.bookings.accepted = [{ id: 5, type: 'club', size: 10, price: 9, minSat: 50, day: d, left: 2, seen: 0, satSum: 0, arrived: true }]
      s.time = hour + PHOTO_WAIT - 1
      expect(shootGroup(s, a)).toBeNull()
      s.time = hour + PHOTO_WAIT
      expect([waves(s, a), waves(s, b)]).toEqual([d < 4, false])
      expect(shootGroup(s, b)?.text).toBe(GROUP_PHOTOS.club[d - 1])
      expect(shootGroup(s, a)).toBeNull()
    }
    expect([groupPhotos(s, 'club'), s.gems - gems]).toEqual([3, 3 * GROUP_PHOTO_GEMS])
  })
})

describe('tour du parc', () => {
  it('la liste suit le niveau et le jour, et le tour complet se paie une seule fois', () => {
    const s = newGame(), gems = s.gems
    expect(rounds(s).map((x) => x.id)).toEqual(['question'])
    s.xp = 1e6
    s.totalDays = 3
    s.bookings.accepted = [{ id: 5, type: 'club', size: 10, price: 9, minSat: 50, day: 3, left: 0, seen: 0, satSum: 0 }]
    expect(rounds(s).map((x) => x.id)).toEqual(['habitue', 'animal', 'objet', 'photo-club', 'question'])
    expect(claimRounds(s)).toBe(0)
    for (const k of ['habitue-jour', 'animal-jour', 'surprise:jour', 'question-jour']) s.content.counters[k] = 3
    expect(roundsReady(s)).toBe(false)
    s.bookings.accepted[0].arrived = true // le groupe est reparti : sa photo ne bloque pas le tour
    expect(roundsReady(s)).toBe(true)
    expect([claimRounds(s), claimRounds(s), s.gems - gems]).toEqual([ROUND_GEMS, 0, ROUND_GEMS])
    s.totalDays = 4
    expect(rounds(s).map((x) => x.id)).toEqual(['habitue', 'animal', 'question'])
    expect(rounds(s).some((x) => x.done)).toBe(false)
  })
})

describe('mémoires de Papi Roger', () => {
  it('une page par tour, quatre par chapitre, dans l’ordre', () => {
    expect([MEMOIR_PAGES.length, ROGER_PAGES]).toEqual([40, 20])
    for (const c of MEMOIRS) {
      expect(c.pages, c.id).toHaveLength(4)
      expect(files, c.id).toContain(img(c.img))
      for (const p of c.pages) expect(p.length, p).toBeLessThanOrEqual(170)
    }
    const s = newGame()
    expect(lastPage(s)).toBeNull()
    s.content.counters.tours = 4
    expect(lastPage(s)).toMatchObject({ n: 4, text: MEMOIRS[0].pages[3] })
    expect([chapterHeard(s, 'poste'), chapterHeard(s, 'marcel')]).toEqual([true, false])
  })
  it('puis les corrections de Marcel, depuis la première, même après cent tours', () => {
    const s = newGame()
    for (const before of [20, 100]) {
      s.content.counters.tours = before
      s.content.counters['tours-marcel'] = 0
      expect([chapterHeard(s, 'cahier'), chapterHeard(s, 'rectif'), marcelPages(s), pagesLeft(s)]).toEqual([true, false, 0, 20])
      for (let n = 1; n <= 20; n++) { countTour(s); expect(lastPage(s)).toMatchObject({ n: 20 + n, text: MEMOIR_PAGES[19 + n], chapter: { marcel: true } }) }
      expect([chapterHeard(s, 'dix'), pagesLeft(s), s.content.counters.tours]).toEqual([true, 0, before + 20])
      countTour(s); countTour(s)
      expect(lastPage(s)).toBeNull()
    }
    expect(pageLabel(20)).toContain('page 20 sur 20'); expect(pageLabel(21)).toContain('Corrections de Marcel, page 1 sur 20')
  })
})

describe('écran de chargement', () => {
  it('des textes courts, propres à la montagne, et un conseil sur trois', () => {
    const all = [...WARMUP, ...HINTS, ...Object.values(WARMUP_HERE).flat()]
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(80)
    for (const w of ['alpes', 'canyon', 'ile']) expect(WARMUP_HERE[w]).toHaveLength(10)
    for (const t of [...WARMUP, ...HINTS]) expect(t).not.toMatch(/vache|sapin|neige|cactus|volcan/i)
    for (const seed of [0, 7]) {
      const l = [0, 1, 2].map((t) => warmupLine(seed, t))
      expect(l.map((x) => x.hint)).toEqual([false, false, true])
      expect(l.filter((x) => WARMUP_HERE.alpes.includes(x.text))).toHaveLength(1)
    }
  })
})

describe('dépliant des montagnes', () => {
  it('chaque montagne a son hôte, trois choses à voir et leurs images', () => {
    for (const w of WORLDS) {
      const b = BROCHURES[w.id]
      expect(b.host).toBe(SHAPERS[w.id].name)
      expect(b.sights).toHaveLength(3)
      for (const [k, text] of b.sights) { expect(files, k).toContain(img('histoires/' + k)); expect(text.length, text).toBeLessThanOrEqual(50) }
    }
  })
})

describe('plaidoyers des bâtiments', () => {
  it('chaque bâtiment à construire est défendu par quelqu’un', () => {
    for (const b of Object.values(BUILDINGS).filter((x) => x.build)) {
      const p = pitchOf(b.id)
      expect(p, b.id).not.toBeNull()
      expect(p!.by, b.id).not.toBe('')
      expect(p!.text.length, p!.text).toBeLessThanOrEqual(90)
      if (p!.face) expect(files, b.id).toContain(img(p!.face))
    }
    for (const k of Object.keys(PITCHES)) expect(BUILDINGS[k as keyof typeof BUILDINGS].build, k).toBeTruthy()
  })
})

describe('idée du shaper', () => {
  it('chaque élément a sa devinette, sans citer son propre nom', () => {
    expect(Object.keys(RIDDLES).sort()).toEqual(ELEMENTS.map((e) => e.id).sort())
    for (const e of ELEMENTS) {
      const [the, it] = RIDDLES[e.id]
      expect(the.toLowerCase()).toContain(e.name.toLowerCase())
      expect(it.toLowerCase(), e.id).not.toContain(e.name.split(' ')[0].toLowerCase() + ' ')
      expect(it, e.id).not.toMatch(/[.]/)
    }
    for (const [a, b] of Object.values(SAYS)) for (const t of [a, b]) { expect(t).toContain('{the}'); expect(t).toContain('{it}') }
  })
  it('propose un combo faisable à la bonne place, et se tait quand il n’y en a pas', () => {
    const s = newGame()
    s.money = 1e6
    const p = PISTES.find((x) => x.level === 'verte')!, st = s.pistes[p.id]
    st.open = true
    st.slots = st.slots.map(() => null)
    expect(shaperIdea(s, p.id)).toBeNull()
    st.slots[0] = 'virage'
    const idea = shaperIdea(s, p.id)!
    expect(idea.slot).toBe(1)
    st.slots[idea.slot] = idea.element
    expect(sim.pisteCombos(s, p.id).map((c) => c.name)).toContain(idea.combo)
    st.slots[1] = null
    s.content.album['co-' + idea.combo] = true // déjà connu : un autre combo passe devant
    expect(shaperIdea(s, p.id)!.combo).not.toBe(idea.combo)
    st.slots = st.slots.map(() => 'virage')
    expect(shaperIdea(s, p.id)).toBeNull()
  })
})

describe('affiches de course', () => {
  it('chaque format a sa scène, sans dévoiler la photo du podium, et chaque niveau ses trois phrases', () => {
    expect(Object.keys(POSTERS).sort()).toEqual(FORMATS.map((f) => f.id).sort())
    for (const [k, text] of Object.values(POSTERS)) { expect(files, k).toContain(img('histoires/' + k)); expect(k).not.toMatch(/^podium/); expect(text.length, text).toBeLessThanOrEqual(115) }
    expect(TIER_WORDS).toHaveLength(COMPET_TIERS.length)
    for (const t of TIER_WORDS.flat()) expect(t.length, t).toBeLessThanOrEqual(65)
  })
})

describe('petit guide', () => {
  it('des réponses courtes, une image par page', () => {
    expect(new Set(HANDBOOK.map((h) => h.id)).size).toBe(HANDBOOK.length)
    for (const h of HANDBOOK) {
      expect(files, h.id).toContain(img(h.img))
      for (const [what, how] of h.rows) { expect(what.length).toBeLessThanOrEqual(40); expect(how.length, how).toBeLessThanOrEqual(120) }
    }
  })
})

describe('habitués qui se croisent', () => {
  it('une ronde par montagne, et une seule rencontre par paire', () => {
    for (const list of [REGULARS, CANYON_REGULARS, ISLE_REGULARS]) {
      const ids = list.map((x) => x.id)
      expect(ids.map((i) => DUOS[i].with).sort()).toEqual([...ids].sort())
      for (const x of list) {
        const d = DUOS[x.id]
        expect(d.with).not.toBe(x.id)
        expect(d.text, x.id).toContain(x.name)
        expect(d.text.length, d.text).toBeLessThanOrEqual(190)
      }
    }
    const s = newGame(), gems = s.gems
    s.content.counters['habitue:firmin'] = 3
    expect(crossPaths(s, 'firmin')).toBeNull()
    s.content.counters['habitue:odette'] = 2
    expect(crossPaths(s, 'firmin')?.title).toBe(DUOS.firmin.title)
    expect(crossPaths(s, 'firmin')).toBeNull()
    expect([duoSeen(s, 'firmin'), s.gems - gems]).toEqual([true, DUO_GEMS])
  })
})

describe('au revoir des habitués', () => {
  it('chacun a ses trois phrases, dites le soir où on lui a parlé', () => {
    const all = Object.values(GOODNIGHTS).flat()
    expect(Object.keys(GOODNIGHTS).sort()).toEqual([...REGULARS, ...CANYON_REGULARS, ...ISLE_REGULARS].map((x) => x.id).sort())
    expect([all.length, new Set(all).size]).toEqual([54, 54])
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(75)
    const s = newGame()
    s.totalDays = 7
    s.lastDay = { ...s.today, riders: 10, satisfaction: 70 }
    expect(goodnight(s)).toBeNull()
    s.content.counters['habitue-jour'] = 7
    expect(goodnight(s)).toBeNull()
    rememberTalk(s, 'odette')
    expect(eveningWord(s)).toEqual({ who: 'Odette', img: 'habitues/odette', text: GOODNIGHTS.odette[1] })
    s.weather = 'orage'
    expect(eveningWord(s)!.who).toBe('')
    s.totalDays = 8
    expect(goodnight(s)).toBeNull()
  })
})

describe('où tu en étais', () => {
  it('rien à dire dans un parc neuf, puis le plus pressé d’abord, trois lignes au plus', () => {
    const s = newGame()
    expect(recap(s)).toEqual([])
    s.totalDays = 12
    expect(recap(s)).toEqual([]) // l'habitué jamais rencontré reste une surprise
    for (const x of REGULARS) s.content.counters['habitue:' + x.id] = 2
    s.content.counters['tresor:pas'] = 1
    s.content.counters['tresor:jour'] = 11
    s.content.counters['voyage:no'] = 1
    s.content.counters['voyage:retour'] = 13
    expect(recap(s).map((x) => x.id)).toEqual(['habitue', 'tresor', 'minibus'])
    expect(recap(s)[2].text).toContain('demain')
    s.competition = { pisteId: 'verte', day: 14, tier: 0 }
    expect(recap(s).map((x) => x.id)).toEqual(['habitue', 'course-bientot', 'tresor'])
    expect(recap(s)[1].text).toContain('dans 2 jours')
    s.competition.day = 12
    s.starToday = 'star1'
    s.bookings.accepted = [{ id: 1, type: 'club', size: 12, price: 10, minSat: 60, day: 12, left: 0, seen: 0, satSum: 0 }]
    const l = recap(s)
    expect([l.length, ...l.map((x) => x.id)]).toEqual([RECAP_MAX, 'course', 'star', 'groupe'])
    expect(l[2].text).toContain('9 h 30')
    for (const x of l) expect(files.has(`/public/art/${x.img.startsWith('ico-') ? 'ui/' : ''}${x.img}.png`), x.img).toBe(true)
  })
})

describe('coups d’œil sur la carte', () => {
  it('chaque élément et le parking ont leurs scènes, courtes et jamais répétées de suite', () => {
    const all = [...Object.values(ELEMENT_GLANCES).flat(), ...PARKING_GLANCES, ...Object.values(LOCAL_PARKING).flat()]
    expect(Object.keys(ELEMENT_GLANCES).sort()).toEqual(ELEMENTS.map((e) => e.id).sort())
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(80)
    for (const e of ELEMENTS) expect(elementGlance(e.id)).not.toBe(elementGlance(e.id))
    expect(parkingGlance()).not.toBe(parkingGlance())
  })
  it('chaque montagne a sa scène sur chaque aménagement', () => {
    const all = Object.values(ELEMENT_GLANCES).flat()
    for (const [w, book] of Object.entries(GLANCES_HERE)) {
      expect(Object.keys(book).sort(), w).toEqual(ELEMENTS.map((e) => e.id).sort())
      for (const t of Object.values(book)) {
        expect(t.length, t).toBeLessThanOrEqual(88)
        expect(t).not.toMatch(/['"%]/)
        if (w !== 'alpes') expect(t).not.toMatch(/sapin|vache|neige|forêt|vallée|marmotte/)
        all.push(t)
      }
    }
    expect(new Set(all).size).toBe(all.length)
  })
})

describe('achat refusé', () => {
  it('dit d’abord pourquoi, puis où chercher ce qui attend vraiment', () => {
    expect(new Set(REFUSAL_WORDS).size).toBe(REFUSAL_WORDS.length)
    for (const t of REFUSAL_WORDS) expect(t.length, t).toBeLessThanOrEqual(75)
    const s = newGame()
    expect([whereToFind(s, false), whereToFind(s, true)]).toEqual([null, null])
    expect(refusal(s, 'Inconnu')).toBe('Inconnu')
    s.buildings.caisse.pending = 340
    expect(whereToFind(s, false)).toContain('340 €')
    const said = Array.from({ length: 6 }, () => refusal(s, NO_MONEY))
    for (const t of said) expect(t.startsWith(NO_MONEY + '. ')).toBe(true)
    said.forEach((t, i) => { if (i) expect(t).not.toBe(said[i - 1]) })
    expect(said.filter((t) => t.includes('340 €')).length).toBe(3)
    s.totalDays = 9 // habitué et question : le tour est ouvert
    expect(whereToFind(s, true)).toContain('tour du parc')
    expect(refusal(s, NO_GEMS).startsWith(NO_GEMS)).toBe(true)
  })
})

describe('lettres après l’histoire', () => {
  it('une lettre par habitué, quelques jours après la fin, une seule fois', () => {
    expect(Object.keys(EPILOGUES).sort()).toEqual([...REGULARS, ...CANYON_REGULARS, ...ISLE_REGULARS].map((x) => x.id).sort())
    for (const e of Object.values(EPILOGUES)) expect(e.text.length, e.text).toBeLessThanOrEqual(200)
    const s = newGame(), gems = s.gems
    s.totalDays = 20
    tickEpilogues(s)
    expect(epiloguesRead(s)).toEqual([])
    s.content.counters['habitue:firmin'] = 5
    markEnd(s, 'firmin')
    tickEpilogues(s)
    expect(epiloguesRead(s)).toEqual([])
    s.totalDays += EPILOGUE_DAYS
    tickEpilogues(s)
    tickEpilogues(s)
    expect(epiloguesRead(s).map((x) => x.from)).toEqual(['Lucien'])
    expect([s.gems - gems, s.news.length]).toEqual([EPILOGUE_GEMS, 1])
    s.content.counters['habitue:odette'] = 5 // partie plus ancienne : aucune date notée
    tickEpilogues(s)
    expect(epiloguesRead(s).length).toBe(2)
  })
})

describe('plaques des pistes', () => {
  it('un texte par piste et par palier, une plaque par soir, payée une seule fois', () => {
    expect([PLAQUES.length, PLAQUE_GEMS.length]).toEqual([PLAQUE_AT.length, PLAQUE_AT.length])
    for (const l of PLAQUES) expect(l.length).toBe(PISTES.length)
    expect(new Set(PLAQUES.flat()).size).toBe(PLAQUES.flat().length)
    for (const t of PLAQUES.flat()) expect(t.length, t).toBeLessThanOrEqual(125)
    expect([0, 1].flatMap((n) => [spottedImg('jukebox', n), spottedImg('brebis', n)]).sort()).toEqual([...SPOTTED_IMGS].sort())
    expect(PLAQUE_IMGS.length).toBe(PLAQUE_AT.length)
    for (const i of [...PLAQUE_IMGS, ...SPOTTED_IMGS, ...LEGEND_IMGS]) expect(files.has(`/public/art/${i}.png`), i).toBe(true)
    const s = newGame(), gems = s.gems, id = PISTES[0].id
    s.content.counters[runsKey(id)] = PLAQUE_AT[0] - 1
    screwPlaques(s)
    expect(plaquesOn(s, id)).toBe(0)
    s.content.counters[runsKey(id)] = PLAQUE_AT[1]
    screwPlaques(s)
    expect(plaquesOn(s, id)).toBe(1)
    screwPlaques(s)
    screwPlaques(s)
    expect([plaquesOn(s, id), s.gems - gems, s.news.length]).toEqual([2, PLAQUE_GEMS[0] + PLAQUE_GEMS[1], 2])
  })
})

describe('clients mémorables', () => {
  it('quatre par service qui encaisse, racontés deux par soir au plus', () => {
    const books = [CLIENTS_ALPES, CLIENTS_FAR.canyon, CLIENTS_FAR.ile] // trois montagnes, trois clientèles
    for (const b of books) expect(Object.keys(b).sort()).toEqual([...REVENUE_BUILDINGS].sort())
    const all = books.flatMap((b) => Object.values(b).flat())
    expect([all.length, new Set(all).size, CLIENT_GEMS.length]).toEqual([books.length * REVENUE_BUILDINGS.length * 4, all.length, CLIENT_AT.length])
    for (const t of all) { expect(t.length, t).toBeLessThanOrEqual(125); expect(t).not.toMatch(/['"]/) }
    const s = newGame(), gems = s.gems
    s.content.counters[clientsKey('caisse')] = 99
    rememberClients(s)
    expect(clientTier(s, 'caisse')).toBe(0)
    for (const b of ['caisse', 'cafe', 'snack'] as const) s.content.counters[clientsKey(b)] = 120
    rememberClients(s)
    expect([s.news.length, s.gems - gems]).toEqual([2, 2 * CLIENT_GEMS[0]])
    rememberClients(s)
    rememberClients(s)
    expect(s.news.length).toBe(3)
  })
  it('chaque vente compte ses clients', () => {
    const s = newGame()
    for (let i = 0; i < 3000; i++) sim.tick(s, 0.1)
    expect(s.content.counters[clientsKey('caisse')]).toBeGreaterThan(0)
  })
})

describe('effet de l’événement du jour', () => {
  it('l’annonce laisse les chiffres aux effets, et se raconte autrement au canyon et sur l’île', () => {
    for (const e of DAY_EVENTS) expect(e.desc, e.id).not.toContain('%')
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(EVENT_WORDS[w]).sort()).toEqual(DAY_EVENTS.filter((e) => !e.world).map((e) => e.id).sort())
    const all: string[] = DAY_EVENTS.flatMap((e) => [e.name, e.desc])
    for (const w of ['canyon', 'ile'] as const) {
      const told = eventsHere(DAY_EVENTS, w)
      expect(eventsHere(DAY_EVENTS, 'alpes')).toEqual(DAY_EVENTS)
      for (const id of Object.keys(EVENT_WORDS[w])) {
        const e = told.find((x) => x.id === id)!
        expect(e.world, id).toBeUndefined()
        expect(e.name.length, e.name).toBeLessThanOrEqual(45)
        expect(eventText(e).length, id).toBeLessThanOrEqual(230)
        expect(e.name + e.desc, id).not.toMatch(/[%'"]|sapin|vache|neige|forêt|vallée|marmotte/)
        // l'heure d'arrivée du groupe est celle de la simulation
        const at = e.desc.match(/à (\d+) h(?: (\d+))?/)
        if (at && e.group) expect(Number(at[1]) * 60 + Number(at[2] ?? 0), id).toBe(e.group.at)
        all.push(e.name, e.desc)
      }
    }
    expect(new Set(all).size).toBe(all.length)
  })
  it('chaque effet chiffré est dit, et rien d’autre', () => {
    for (const ev of EVENTS) {
      const t = eventEffects(ev)
      expect(t.includes('affluence'), ev.id).toBe(Math.round(Math.abs(ev.demand - 1) * 100) > 0)
      expect(t.includes('satisfaction'), ev.id).toBe(!!ev.sat)
      expect(t.includes('groupe'), ev.id).toBe(!!ev.group)
      expect(t, ev.id).not.toMatch(/NaN|undefined/)
      expect(eventText(ev).length, ev.id).toBeLessThanOrEqual(230)
    }
    expect(eventEffects({ id: 'x', name: '', desc: '', demand: 0.8, sat: 1, wear: 1.5 })).toBe('−20 % d’affluence, +1 point de satisfaction, pistes usées 50 % plus vite.')
  })
})

describe('pourquoi ce monde aujourd’hui', () => {
  it('chaque raison annoncée correspond à ce que la simulation applique', () => {
    const s = newGame()
    s.price = Math.round(sim.fairPrice(s) * 1.5)
    s.autoPrice = false
    s.reputation = 90
    const pct = (id: string) => crowdReasons(s).find((r) => r.id === id)?.pct ?? 0
    const ratio = (change: () => void) => { const a = sim.expectedRiders(s); change(); return sim.expectedRiders(s) / a }
    const near = (a: number, b: number) => expect(Math.abs(a - b)).toBeLessThan(0.05)
    s.pistes[PISTES[0].id].slots[0] = 'virage'
    s.weather = 'nuageux'
    expect(pct('ciel')).toBe(0)
    near(ratio(() => { s.weather = 'pluie' }), 1 + -0.4)
    expect(pct('ciel')).toBe(-40)
    near(ratio(() => { s.boost = 2 }), 1.5)
    expect(pct('pub')).toBe(50)
    const ev = EVENTS.find((e) => e.demand > 1.2)!
    near(ratio(() => { s.event = ev.id }), ev.demand)
    expect(pct('jour')).toBe(Math.round((ev.demand - 1) * 100))
    expect(pct('avis')).toBe(30)
    expect(pct('prix')).toBeLessThan(0)
    for (const r of crowdReasons(s)) {
      expect(r.line, r.id).toBeTruthy()
      expect(files.has(`/public/art/ui/${r.img}.png`), r.img).toBe(true)
    }
  })
})

describe('réclamations', () => {
  it('toute cause de mécontentement a ses phrases, courtes et uniques', () => {
    const services = Object.values(BUILDINGS).filter((b) => b.service)
    const keys = ['chute', 'prix', 'meteo', 'ennui', 'file:caisse', 'file:navette', ...new Set(PISTES.filter((p) => p.lift).map((p) => 'file:' + p.lift)),
      ...services.filter((b) => b.service!.missing > 0).map((b) => 'manque:' + b.id), ...services.map((b) => 'complet:' + b.id)]
    for (const k of keys) expect(COMPLAINTS[k]?.length, k).toBe(6)
    const all = [...Object.values(COMPLAINTS).flat(), ...NOTHING_WRONG]
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(100)
    const s = newGame()
    expect(complaint(s, 'chute')).not.toBe((s.totalDays++, complaint(s, 'chute')))
    expect(complaint(s, 'inconnu')).toBe('')
  })
})

describe('stages des gérants', () => {
  it('un stage par niveau, et deux mots pour chaque gérant', () => {
    expect(COURSES.length).toBe(MANAGER_MAX)
    expect(Object.keys(COURSE_WORDS).sort()).toEqual(Object.keys(STAFF).sort())
    const all = [...COURSES.flat(), ...Object.values(COURSE_WORDS).flat()]
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame()
    s.buildings.caisse.mlv = 1
    expect(courseDone(s, 'caisse')).toContain('Maurice')
    expect([courseWord('caisse', 4), nextCourse(MANAGER_MAX)]).toEqual(['', ''])
    expect(courseWord('caisse', MANAGER_MAX)).toBe(COURSE_WORDS.caisse![1])
  })
})

describe('renforts', () => {
  it('chaque élément a sa matière, chaque matière un travail par niveau', () => {
    expect(Object.keys(MATTER).sort()).toEqual(ELEMENTS.map((e) => e.id).sort())
    for (const w of Object.values(WORKS)) expect(w.length).toBe(ELEMENT_MAX)
    const all = Object.values(WORKS).flat(2)
    expect(new Set(all).size).toBe(all.length)
    for (const e of ELEMENTS) for (let l = 1; l <= ELEMENT_MAX; l++) expect(workDone(e.id, l).length, e.id + l).toBeLessThanOrEqual(150)
    expect(workName('virage', ELEMENT_MAX + 1)).toBe('')
  })
})

describe('éclairage des pistes', () => {
  it('chaque piste de chaque montagne a son soir', () => {
    const all = [ALL_LIT, ...RELIGHT, ...Object.values(LIGHTS).flatMap((w) => Object.values(w).flat())]
    expect(new Set(all).size).toBe(all.length)
    for (const [w, l] of Object.entries(LIGHTS)) expect(Object.keys(l), w).toEqual(w === 'alpes' ? PISTES.map((p) => p.id) : Object.keys(LEGENDS[w as 'ile']))
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(150)
    for (const i of Object.values(LIGHT_IMG)) expect(exists(i), i).toBe(true)
    const s = newGame()
    s.news.length = 0
    PISTES.forEach((p) => { s.pistes[p.id].lit = true })
    lightUp(s, 'lac'); lightUp(s, 'lac')
    expect(s.news.map((n) => n.text)).toEqual([LIGHTS.alpes.lac[0], ALL_LIT, expect.any(String), ALL_LIT])
    expect(RELIGHT).toContain(s.news[2].text)
  })
})

describe('campagnes de pub', () => {
  it('chaque campagne a son affiche et ses échos', () => {
    const all = Object.values(CAMPAIGNS).flat()
    const texts = all.flatMap((c) => [c.name, c.slogan, ...c.heard])
    expect(new Set(texts).size).toBe(texts.length)
    for (const c of all) expect(exists(c.img), c.img).toBe(true)
    for (const t of texts) expect(t.length, t).toBeLessThanOrEqual(110)
  })
  it('court le temps payé, puis laisse la place à la suivante', () => {
    const s = newGame()
    s.gems = 100
    const first = nextCampaign(s)
    s.boost = 2
    expect(runningCampaign(s)).toBeNull()
    s.boost = 0
    expect(sim.buyBoost(s).ok).toBe(true)
    launchCampaign(s)
    expect(runningCampaign(s)).toBe(first)
    expect(nextCampaign(s)).not.toBe(first)
    s.totalDays += s.boost
    expect(runningCampaign(s)).toBeNull()
  })
})

describe('au fond du coffre', () => {
  it('une trouvaille par jour, chacune une seule fois', () => {
    expect(new Set(TILL_FINDS).size).toBe(TILL_FINDS.length)
    for (const t of TILL_FINDS) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame()
    const gems = s.gems
    expect(tillFind(s)).toContain(TILL_FINDS[0])
    expect(tillFind(s)).toBe('')
    for (let i = 0; i < TILL_FINDS.length + 3; i++) { s.totalDays++; tillFind(s) }
    expect(s.gems - gems).toBe(TILL_FINDS.length)
  })
})

describe('ceux qui veillent sur les lieux', () => {
  it('tout bâtiment sans gérant a quelqu’un', () => {
    const alone = Object.values(BUILDINGS).filter((b) => b.upgrades.length && !b.managerCost).map((b) => b.id)
    expect(Object.keys(KEEPERS).sort()).toEqual(alone.sort())
    const all = Object.values(KEEPERS).flatMap((k) => k.lines)
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(150)
    const names = [...Object.values(KEEPERS), ...Object.values(STAFF)].map((k) => k.name)
    for (const id of Object.keys(KEEPERS)) expect(files, id).toContain(img('gerants/' + id))
    for (const r of [...REGULARS, ...CANYON_REGULARS, ...ISLE_REGULARS]) { expect(r.img).toBe('habitues/' + r.id); expect(files, r.id).toContain(img(r.img)) }
    names.push(...[...REGULARS, ...CANYON_REGULARS, ...ISLE_REGULARS.filter((x) => !REGULARS.includes(x))].map((k) => k.name))
    expect(new Set(names).size).toBe(names.length)
    expect(keeperLine(newGame(), 'navette')).toBe(KEEPERS.navette!.lines[0])
    expect(Object.keys(KEEPER_DAYS).sort()).toEqual(alone.sort())
    const days = Object.values(KEEPER_DAYS).flat()
    expect(new Set([...all, ...days]).size).toBe(all.length + days.length)
    for (const t of days) expect(t.length, t).toBeLessThanOrEqual(130)
    const s = newGame(), heard = new Set<string>()
    for (s.totalDays = 1; s.totalDays <= 8; s.totalDays++) heard.add(keeperLine(s, 'secours'))
    expect(heard.size).toBe(5)
  })
})

describe('le mois qui commence', () => {
  it('sept mois par montagne, annoncés une seule fois chacun', () => {
    const texts = [...Object.values(MONTH_TALES).flat().flatMap((t) => t.slice(1)), ...Object.values(MORE_MONTH_TALES).flat(2)]
    for (const w of Object.values(MORE_MONTH_TALES)) { expect(w.length).toBe(MONTHS.length); for (const t of w) expect(t.length).toBe(4) }
    for (const t of [...MORE_MONTH_TALES.canyon, ...MORE_MONTH_TALES.ile].flat()) expect(t).not.toMatch(/sapin|vache|neige|forêt|vallée|marmotte/i)
    expect(new Set(texts).size).toBe(texts.length)
    for (const t of texts) expect(t.length, t).toBeLessThanOrEqual(130)
    for (const w of Object.values(MONTH_TALES)) { expect(w.length).toBe(MONTHS.length); for (const t of w) expect(exists(t[0]), t[0]).toBe(true) }
    expect([monthPull(2), monthPull(3), monthPull(0)]).toEqual(['Affluence du mois : normale.', 'Affluence du mois : +30 %.', 'Affluence du mois : −35 %.'])
    const s = newGame()
    const told = (year: number) => { s.news.length = 0; s.year = year; for (s.day = 1; s.day <= 28; s.day++) announceMonth(s); return s.news.length }
    expect([told(1), told(2)]).toEqual([6, 7])
    s.day = 1
    const seasons = [0, 1, 2, 3, 4, 5, 6, 7].map((count) => { s.year = 1; s.prestige.count = count; return monthTale(s).text })
    expect(new Set(seasons).size).toBe(8) // un nouveau parc n’entend pas les mêmes mois
  })
})

describe('toucher le paysage', () => {
  it('chaque endroit peint a ses deux phrases', () => {
    const all = [...Object.values(LANDMARKS).flat(2), ...Object.values(MOMENTS).flat().flatMap((m) => Object.values(m))]
    expect(new Set(all).size).toBe(all.length)
    for (const w of ['alpes', 'canyon', 'ile'] as const) expect([LANDMARKS[w].length, MOMENTS[w].length]).toEqual([placesOf(w).length, placesOf(w).length])
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(120)
  })
  it('change avec la pluie et la fin de journée', () => {
    const s = newGame(), [a] = MOMENTS.alpes, plain = LANDMARKS.alpes[0][1]
    s.weather = 'soleil'; s.time = 12 * 60
    expect([2, 3, 4, 5, 6].map((n) => again(s, 0, n))).toEqual([plain, a.encore, plain, a.encore, plain])
    s.time = 17.5 * 60
    expect([again(s, 0, 2), again(s, 0, 3)]).toEqual([a.soir, a.encore])
    s.weather = 'pluie'
    expect(again(s, 0, 2)).toBe(a.pluie)
  })
  it('une gemme la première fois, puis une autre phrase, et rien ailleurs', () => {
    const s = newGame()
    const gems = s.gems, lake = placesOf()[0]
    expect(touchLandmark(s, lake.x, lake.y)?.first).toBe(true)
    expect(touchLandmark(s, lake.x, lake.y)?.first).toBe(false)
    expect([s.gems - gems, landmarksSeen(s)]).toEqual([1, 1])
    expect(touchLandmark(s, 9999, 9999)).toBeNull()
  })
  it('ne souffle pas la réponse de l’énigme du jour', () => {
    const s = newGame()
    s.xp = 1e6
    const r = riddle(s)!
    expect(touchLandmark(s, r.x, r.y)).toBeNull()
  })
})

describe('avantages et talents racontés', () => {
  it('trois phrases courtes chacun, selon le niveau', () => {
    expect(Object.keys(PERK_TALES).sort()).toEqual(GEM_PERKS.map((p) => p.id).sort())
    expect(Object.keys(TALENT_TALES).sort()).toEqual(TALENTS.map((t) => t.id).sort())
    for (const t of [...Object.values(PERK_TALES), ...Object.values(TALENT_TALES)].flat()) expect(t.length, t).toBeLessThanOrEqual(110)
    const t = PERK_TALES.sponsor
    expect([tale(t, 0, 10), tale(t, 4, 10), tale(t, 10, 10)]).toEqual(t)
  })
})

describe('améliorations racontées', () => {
  it('deux phrases par amélioration, à mi-chemin et au bout', () => {
    for (const b of Object.values(BUILDINGS)) {
      expect(Object.keys(UPGRADE_TALES[b.id]).sort(), b.id).toEqual(b.upgrades.map((u) => u.id).sort())
      for (const u of b.upgrades) for (const t of UPGRADE_TALES[b.id][u.id]) expect(t.length, t).toBeLessThanOrEqual(90)
    }
    const [half, full] = UPGRADE_TALES.cafe.places
    expect([4, 5, 6, 10].map((n) => upgradeTale('cafe', 'places', n, 10))).toEqual([undefined, half, undefined, full])
  })
})

describe('le mot de l’équipe d’entretien', () => {
  it('se propose, puis raconte sa nuit selon l’état des pistes et le ciel', () => {
    const s = newGame()
    const c = CREWS.alpes
    s.crew = false
    expect(crewNote(s).text).toBe(c.offer)
    s.crew = true; s.weather = 'soleil'
    const open = PISTES.filter((p) => s.pistes[p.id].open)
    const heard = new Set<string>()
    for (let d = 0; d < 24; d++) { s.totalDays = d; heard.add(crewNote(s).text) }
    expect(heard).toEqual(new Set([...c.says.impeccable, ...c.says.nuit, ...MORE_CREW.alpes.impeccable, ...MORE_CREW.alpes.nuit]))
    s.weather = 'pluie'
    expect([...c.says.pluie, ...MORE_CREW.alpes.pluie]).toContain(crewNote(s).text)
    s.pistes[open[0].id].cond = 30
    expect(crewNote(s).text).toContain(open[0].name)
    const more = Object.values(MORE_CREW).flatMap((w) => Object.values(w).flat())
    expect(new Set(more).size).toBe(39)
    for (const t of more) expect(t.length, t).toBeLessThanOrEqual(100)
    for (const w of Object.values(MORE_CREW)) for (const t of w.usee) expect(t).toContain('{piste}')
    for (const w of Object.values(CREWS)) for (const t of [w.offer, ...Object.values(w.says).flat()]) expect(t.length, t).toBeLessThanOrEqual(100)
  })
})

describe('noms de pistes dans les phrases des stars', () => {
  it('un nom pluriel ou choisi par le joueur ne casse aucun accord', () => {
    const check = (t: string) => {
      expect(t).not.toMatch(/LesMyrtilles ((a|est|me|se|va|fait|passe|demande|mérite|manque|tourne|plaît|grince|y) |[nms]’)/)
      expect(t).not.toMatch(/ (de|à|que) LesMyrtilles/)
    }
    for (const v of Object.values(VOICES)) for (const line of [...v.worn, ...v.great, ...v.good, ...v.meh, ...v.combo]) check(line('LesMyrtilles', 'Ligne'))
    for (const v of Object.values(MORE_VOICES)) for (const t of [...v.worn, ...v.great, ...v.good, v.meh]) { expect(t.split('{p}').length, t).toBe(2); check(t.replace('{p}', 'LesMyrtilles')) }
  })
})

describe('une décision passée se comprend seule', () => {
  it('le journal, le livre du parc et le film rappellent la question ou la réponse', () => {
    const s = newGame(), d = DILEMMAS.find((x) => x.img.startsWith('histoires/') && x.text.length + x.choices[0].text.length < 300)!
    s.totalDays = 20
    s.content.journal = [{ day: 18, year: 1, title: d.title, text: d.choices[0].text, img: d.img }]
    expect(decisionTold(s.content.journal[0])).toEqual({ id: d.id, asked: d.text, label: d.choices[0].label })
    expect(decisionTold({ title: d.title, text: 'Autre chose.' })).toBeNull()
    expect(decisionTold({ title: 'Autre chose', text: null as unknown as string })).toBeNull()
    expect(retro(s, new Date(2026, 11, 28)).map((x) => x.text)).toContain(`${d.text} ${d.choices[0].text}`)
    expect(writePage(s)!.text).toContain(`« ${d.title} », et ta réponse : « ${d.choices[0].label} »`)
    s.content.journal = [{ day: 18, year: 1, title: 'Abîmé', text: null as unknown as string, img: 'histoires/duo' }]
    expect(() => retro(s, new Date(2026, 11, 28))).not.toThrow()
  })
})

describe('une parole gardée au journal', () => {
  it('a ses guillemets et son auteur', () => {
    expect(spoken('Tu as dit « oui ».')).toBe('« Tu as dit “oui”. »')
    expect(spoken('Bien vu.', 'Firmin, cartographe')).toBe('« Bien vu. » Firmin, cartographe.')
    const s = newGame(), c = chronicleOf(s).chapters[0], was = c.progress
    c.progress = () => [1, 1]
    finishChronicleChapter(s)
    c.progress = was
    expect(s.content.journal[0].text).toBe(spoken(c.thanks, chronicleOf(s).host))
  })
})

describe('le projet du mois', () => {
  const next = (s: GameState) => { s.day += 4; s.totalDays += 4; startMonthGoal(s) }
  it('se choisit une fois par mois, avance, puis se prend une seule fois', () => {
    const s = newGame()
    s.day = 1; startMonthGoal(s)
    const first = monthGoal(s)!
    expect(first.value).toBe(0)
    startMonthGoal(s)
    expect(monthGoal(s)).toEqual(first)
    s.content.counters['projet-genre'] = MONTH_KINDS.findIndex((k) => k.id === 'course')
    s.content.counters['projet-depart'] = s.stats.races; s.content.counters['projet-but'] = 1
    expect(claimMonthGoal(s)).toBe(0)
    s.stats.races++
    expect(monthGoalReady(s)).toBe(true)
    const gems = s.gems
    expect(claimMonthGoal(s)).toBe(MONTH_GEMS)
    expect(claimMonthGoal(s)).toBe(0)
    expect(s.gems).toBe(gems + MONTH_GEMS)
    expect(s.content.counters.projets).toBe(1)
  })
  it('se rappelle au retour quand il est fini ou presque', () => {
    const s = newGame()
    const id = () => recap(s).map((x) => x.id)
    startMonthGoal(s)
    expect(id()).not.toContain('projet')
    Object.assign(s.content.counters, { 'projet-genre': MONTH_KINDS.findIndex((k) => k.id === 'groupes'), 'projet-depart': 0, 'projet-but': 2 })
    s.stats.groups = 1
    expect(id()).not.toContain('projet')
    s.day = 4
    expect(id()).toContain('projet')
    s.day = 1; s.stats.groups = 2
    expect(id()).toContain('projet')
    claimMonthGoal(s)
    expect(id()).not.toContain('projet')
    for (const k of MONTH_KINDS) for (const t of [...k.why, ...k.done]) expect(t.length, t).toBeLessThanOrEqual(90)
    expect(Object.keys(MORE_MONTHS).sort()).toEqual(MONTH_KINDS.map((k) => k.id).sort())
    const told = [...MONTH_KINDS, ...Object.values(MORE_MONTHS)].flatMap((k) => [...k.why, ...k.done])
    expect(new Set(told).size).toBe(MONTH_KINDS.length * 12)
    for (const t of told) expect(t.length, t).toBeLessThanOrEqual(90)
  })
  it('dès les premières semaines, il ne tourne pas entre trois idées', () => {
    const s = newGame(), names = new Set<string>()
    s.history = [1, 2, 3].map((day) => ({ day, revenue: 900, riders: 30, sat: 70 }))
    s.stats.revenue = 2700
    for (let m = 0; m < 6; m++) { startMonthGoal(s); names.add(monthGoal(s)!.id); expect(monthGoal(s)!.value).toBe(0); expect(monthGoal(s)!.goal).toBeGreaterThan(0); next(s) }
    expect(names.size).toBeGreaterThanOrEqual(5)
    Object.assign(s.content.counters, { 'projet-genre': MONTH_KINDS.findIndex((k) => k.id === 'bonjour'), 'projet-depart': 0, 'projet-but': 25, saluts: 25 })
    expect(monthGoal(s)!.reached).toBe(true)
  })
  it('un projet fini mais oublié est payé, et deux mois de suite diffèrent', () => {
    const s = newGame()
    s.stats.races = 1; s.stats.groups = 2; s.content.counters.tours = 1; s.content.counters['questions-bonnes'] = 1
    Object.assign(s.content.counters, { ['habitue:' + REGULARS[0].id]: 1, ['excuse:' + EXCUSES[0].id]: 1, 'photo-groupe:club': 1, decisions: 3 })
    s.xp = 1e6; Object.assign(Object.values(s.lots).find((l) => !l.building)!, { owned: true, building: 'atelier', buildLeft: 0 })
    s.history = [1, 2, 3].map((day) => ({ day, revenue: 900, riders: 30, sat: 70 }))
    startMonthGoal(s)
    const seen = new Set<string>()
    for (let m = 0; m < MONTH_KINDS.length; m++) { // tous passent avant qu’un seul ne revienne
      const was = monthGoal(s)!.id
      expect(seen.has(was)).toBe(false)
      seen.add(was)
      if (s.day + 4 > 28) { s.day -= 28; s.year++ }
      next(s)
      expect(monthGoal(s)!.id).not.toBe(was)
    }
    expect(seen.size).toBe(MONTH_KINDS.length)
    s.content.counters['projet-genre'] = 5; s.content.counters['projet-depart'] = s.stats.races; s.content.counters['projet-but'] = 1
    s.stats.races++
    const gems = s.gems
    if (s.day + 4 > 28) { s.day -= 28; s.year++ }
    next(s)
    expect(s.gems).toBe(gems + MONTH_GEMS)
  })
  it('un même projet ne redit pas sa phrase avant six fois, quel que soit le rythme', () => {
    const s = newGame(), told: string[] = []
    s.reputation = 50
    for (const b of Object.values(BUILDINGS)) for (const u of b.upgrades) s.buildings[b.id].levels[u.id] = u.costs.length
    for (const p of Object.values(s.pistes)) { p.slots = p.slots.map(() => 'virage'); p.lv = p.lv.map(() => 8) }
    s.stats.races = 1; s.stats.groups = 2; s.content.counters['questions-bonnes'] = 1 // cinq projets possibles
    startMonthGoal(s)
    for (let m = 0; m < 30; m++) { const g = monthGoal(s)!; if (g.id === 'visiteurs') told.push(g.done); if (s.day + 4 > 28) { s.day -= 28; s.year++ } next(s) }
    expect([told.length, new Set(told).size]).toEqual([6, 6])
  })
  it('un parc terminé garde un projet faisable', () => {
    const s = newGame()
    for (const b of Object.values(BUILDINGS)) for (const u of b.upgrades) s.buildings[b.id].levels[u.id] = u.costs.length
    for (const p of Object.values(s.pistes)) { p.slots = p.slots.map(() => 'virage'); p.lv = p.lv.map(() => 8) }
    s.reputation = 50
    for (let m = 0; m < 5; m++) { next(s); expect(['visiteurs', 'bonjour']).toContain(monthGoal(s)!.id) }
  })
  it('une sauvegarde abîmée ou ancienne n’affiche rien', () => {
    const s = newGame()
    expect(monthGoal(s)).toBeNull()
    s.content.counters['projet-genre'] = 99
    expect(monthGoal(s)).toBeNull()
  })
})

describe('les riders parlent de leur journée', () => {
  it('événement, star, repas, monde et mois, sans trou dans les phrases', () => {
    const s = newGame()
    s.weather = 'soleil'; s.event = null; s.starToday = null; s.time = 10 * 60
    expect(dayTalk(s, { id: 1 })).toEqual([])
    expect(monthTalk(s)).toEqual([MONTH_TALK.alpes[0]])
    s.weather = 'pluie'
    expect(monthTalk(s)).toEqual([])
    const ev = EVENTS[0]
    s.event = ev.id; s.starToday = STARS[0].id; s.time = 12.5 * 60
    const heard = Array.from({ length: 20 }, (_, id) => dayTalk(s, { id })).flat()
    expect(heard.some((t) => t.includes(ev.name))).toBe(true)
    expect(heard.some((t) => t.includes(STARS[0].name))).toBe(true)
    expect(Object.keys(STAR_SIGHTED).sort()).toEqual(STARS.map((x) => x.id).sort())
    for (const x of STARS) for (const t of STAR_SIGHTED[x.id]) expect(t, t).toContain(x.name)
    for (const w of Object.keys(MONTH_TALK) as (keyof typeof MONTH_TALK)[]) expect(MORE_MONTH_TALK[w], w).toHaveLength(7)
    const extra = [...Object.values(STAR_SIGHTED).flat(), ...Object.values(MORE_MONTH_TALK).flat(2)]
    expect(new Set(extra).size).toBe(extra.length)
    for (const t of extra) { expect(t.length, t).toBeLessThanOrEqual(110); expect(t).not.toMatch(/['"]/) }
    s.weather = 'soleil'
    expect(new Set([0, 1, 2].map((id) => monthTalk(s, { id })[0])).size).toBe(3)
    expect(heard.some((t) => NOON.includes(t))).toBe(true)
    expect(heard.join()).not.toMatch(/\{x\}|undefined/)
    for (const m of Object.values(MONTH_TALK)) expect(m).toHaveLength(7)
    for (const t of [...EVENT_TALK, ...STAR_SEEN, ...BUSY, ...QUIET, ...NOON, ...BOSS_TALK.flat(), ...Object.values(MONTH_TALK).flat()]) expect(t.length, t).toBeLessThanOrEqual(100)
  })
})

describe('les modes d’emploi se taisent', () => {
  it('trois fois au plus, chacun son compte', () => {
    const s = newGame()
    expect(Array.from({ length: 6 }, () => tip(s, 'photo')).filter(Boolean)).toHaveLength(TIP_MAX)
    expect(tip(s, 'question')).toBe(true)
    s.content.counters['conseil:photo'] = NaN
    expect(tip(s, 'photo')).toBe(true)
  })
  it('chaque objet a ses quatre annonces, qui ne le nomment pas', () => {
    for (const book of [CLUES_OF, MORE_CLUES]) expect(Object.keys(book).sort()).toEqual(SURPRISES.map((x) => x.id).sort())
    const all = [...Object.values(CLUES_OF), ...Object.values(MORE_CLUES)].flat()
    expect(new Set(all.map((c) => c[0])).size).toBe(all.length)
    for (const x of SURPRISES) for (const [title, text] of [...CLUES_OF[x.id], ...MORE_CLUES[x.id]]) {
      expect(title.length, title).toBeLessThanOrEqual(45)
      expect(text.length, text).toBeLessThanOrEqual(150)
      expect(text).toContain('« {x} »')
      expect(title + text, title).not.toMatch(/['"]|(de|à|que) « \{x\}/)
      expect((title + ' ' + text).toLowerCase(), title).not.toContain(x.name.toLowerCase().replace(/très gros(se)? /, '').split(' ')[1])
      if (!x.world) expect(title + text, title).not.toMatch(/sapin|vache|neige|forêt|vallée|marmotte|sommet/i)
    }
    expect([0, 1, 2, 3, 4, 5, 6].map((n) => clueFor('piano', n, 'Test')?.title)).toEqual([CLUES_OF.piano[0][0], CLUES_OF.piano[1][0], undefined, MORE_CLUES.piano[0][0], MORE_CLUES.piano[1][0], undefined, CLUES_OF.piano[0][0]])
  })
  it('l’objet trouvé et la légende varient ensuite', () => {
    for (const t of SPOTTED) { expect(t).toContain('« {x} »'); expect(t.length, t).toBeLessThanOrEqual(110) }
    for (const w of Object.values(LEGENDS)) for (const l of Object.values(w)) for (const t of l) { expect(t.startsWith(teaser(t))).toBe(true); expect(teaser(t).length, t).toBeGreaterThan(5); expect(teaser(t).length, t).toBeLessThanOrEqual(170) }
  })
})

describe('le mot des groupes fidèles', () => {
  it('chaque groupe a les siens, courts et tous différents', () => {
    expect(Object.keys(LOYAL_WORDS).sort()).toEqual(GROUPS.map((g) => g.id).sort())
    const all = Object.values(LOYAL_WORDS).flatMap((w) => [...w.back, w.bad]).concat(Object.values(MORE_LOYAL).flat())
    expect(Object.keys(MORE_LOYAL).sort()).toEqual(Object.keys(LOYAL_WORDS).sort())
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(115)
  })
  it('ils se suivent sans jamais se répéter deux fois de suite, et le mauvais jour a deux versions', () => {
    const s = newGame()
    for (let i = 0; i < LOYAL_VISITS; i++) groupLetter(s, 'famille', true)
    const said = Array.from({ length: 11 }, () => groupLetter(s, 'famille', true))
    expect(new Set(said.slice(0, 10)).size).toBe(10)
    expect(said[10]).toBe(said[0])
    for (const t of said) expect(t.split('«').length, t).toBe(2) // pas de guillemets l’un dans l’autre
    const bad = groupLetter(s, 'famille', false)
    s.totalDays++
    expect(groupLetter(s, 'famille', false)).not.toBe(bad)
  })
})

describe('les grandes histoires et leur montagne', () => {
  it('chaque montagne commence par deux longues histoires à elle, les autres viennent ensuite', () => {
    expect(Object.values(FIRST_LONG).flat().sort()).toEqual([...LONG_STORIES].sort()) // toute nouvelle longue histoire doit avoir sa montagne
    const s = newGame()
    for (const w of ['alpes', 'canyon', 'ile'] as const) {
      const weigh = () => LONG_STORIES.filter((id) => !FIRST_LONG[w].includes(id)).map((id) => closeness(s, dilemmaById(id)!, w))
      s.content.seen = {}
      const home = () => FIRST_LONG[w].map((id) => closeness(s, dilemmaById(id)!, w))
      expect(Math.min(...home())).toBeGreaterThan(Math.max(...weigh()) * 5)
      const start = Math.max(...weigh())
      s.content.seen[FIRST_LONG[w][0]] = 3
      const one = Math.min(...weigh())
      s.content.seen[FIRST_LONG[w][1]] = 9
      expect(one).toBeGreaterThan(start); expect(Math.min(...weigh())).toBeGreaterThan(one)
    }
  })
})

describe('le retour des stars', () => {
  it('chaque star a ses six arrivées et ses six retrouvailles', () => {
    for (const book of [STAR_RETURNS, MORE_RETURNS]) expect(Object.keys(book).sort()).toEqual(STARS.map((x) => x.id).sort())
    const all = [...Object.values(STAR_RETURNS), ...Object.values(MORE_RETURNS)].flatMap((r) => [...r.arrive, ...r.again])
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) { expect(t.length, t).toBeLessThanOrEqual(115); expect(t).not.toMatch(/['"]/) }
    for (const x of STARS) for (const t of [...STAR_RETURNS[x.id].arrive, ...MORE_RETURNS[x.id].arrive]) expect(t, t).toContain(x.name.split(' ')[0])
  })
  it('présentation la première fois, puis une arrivée différente à chaque visite', () => {
    const s = newGame()
    expect(starArrives(s, 'star4')).toBeNull()
    const said = [1, 2, 3, 4, 5, 6].map((visits) => { s.stars.star4 = { visits }; return starArrives(s, 'star4') + starAgain(s, 'star4') })
    expect(new Set(said).size).toBe(6)
    s.stars.star4 = { visits: NaN }
    expect(starAgain(s, 'star4')).toBeTruthy()
  })
})

describe('chaque star est au complet', () => {
  it('un portrait, une silhouette dans l’atlas et un effet sur le parc', () => {
    const poses = Object.keys(atlas.anim).filter((k) => k.startsWith('star1-')).map((k) => k.slice(6))
    expect(poses.length).toBeGreaterThan(10)
    for (const x of STARS) {
      expect(files.has('/public/art/' + x.file), x.name).toBe(true)
      for (const pose of poses) expect(Object.keys(atlas.anim), `${x.name} ${pose}`).toContain(`${x.sprite ?? x.id}-${pose}`)
      expect(STAR_PERK[x.id]?.rep, x.name).toBeGreaterThan(0)
    }
    expect(new Set(STARS.map((x) => x.name.split(' ')[0])).size).toBe(STARS.length)
  })
})

describe('le sacre du champion', () => {
  it('chaque coureur a son discours', () => {
    for (const x of [...PROS.map((p) => p.name), ...STARS.filter((x) => TEAM[x.id]).map((x) => x.name)]) expect(crownWords(x), x).toBeTruthy()
    expect(Object.keys(CROWNS)).toHaveLength(PROS.length + Object.keys(TEAM).length)
    for (const t of Object.values(CROWNS)) expect(t.length, t).toBeLessThanOrEqual(110)
  })
  it('transmettre le parc sacre le premier et vide le classement', () => {
    const s = newGame()
    expect(crownAhead(s)).toBeNull()
    closeSeason(s, 1, true)
    expect(s.content.championship.palmares).toHaveLength(0)
    s.prestige.count = 2
    s.content.championship.points = { 'Lou Garnier': 25, 'Elsa Brun': 43 }
    expect(crownAhead(s)).toEqual({ name: 'Elsa Brun', points: 43 })
    closeSeason(s, 1, true)
    expect(s.news.at(-1)!.title).toBe('Un dernier podium avant de partir')
    expect(s.news.at(-1)!.text).toContain(crownWords('Elsa Brun')!)
    expect(s.content.championship.palmares[0]).toMatchObject({ park: 3, year: 1, name: 'Elsa Brun' })
    expect(crownAhead(s)).toBeNull()
  })
})

describe('l’année à thème d’un nouveau parc', () => {
  it('chaque thème a son arrivée', () => {
    expect(Object.keys(THEME_ARRIVAL).sort()).toEqual(SEASON_THEMES.map((t) => t.id).sort())
    for (const t of Object.values(THEME_ARRIVAL)) expect(t.length, t).toBeLessThanOrEqual(125)
  })
  it('le thème promis avant la vente est bien celui que l’on trouve et que l’on annonce', () => {
    const s = newGame()
    announceTheme(s, true)
    expect(s.news).toHaveLength(0) // pas de thème dans le tout premier parc
    for (const [year, count] of [[1, 0], [3, 0], [1, 4], [2, 12]]) {
      s.year = year; s.prestige.count = count
      const promised = nextParkTheme(s)
      s.year = 1; s.prestige.count++; s.news.length = 0
      expect(seasonTheme(s)).toBe(promised)
      announceTheme(s, true)
      expect(s.news[0]).toMatchObject({ title: promised.name })
      expect(s.news[0].text).toContain(promised.effect)
    }
  })
})

describe('le mot du soir n’oublie aucune phrase', () => {
  const evenings = (weather: 'pluie' | 'orage', manager: boolean, nights: number) => {
    const s = newGame()
    s.lastDay = { ...s.today, riders: 40, satisfaction: 70 }
    s.weather = weather
    s.buildings.caisse.manager = manager
    return new Set(Array.from({ length: nights }, (_, i) => { s.totalDays = i + 1; return eveningWord(s)!.text }))
  }
  it('chaque phrase d’une scène finit par sortir, avec ou sans gérant', () => {
    for (const id of ['pluie', 'orage'] as const) for (const manager of [false, true]) {
      const heard = evenings(id, manager, 40)
      for (const l of EVENING_SCENES.find((x) => x.id === id)!.lines) expect(heard.has(l), `${id} ${manager} ${l}`).toBe(true)
    }
  })
  it('dix phrases par scène, six par gérant', () => {
    for (const x of EVENING_SCENES) expect(x.lines, x.id).toHaveLength(10)
    for (const [b, l] of Object.entries(EVENING_STAFF)) expect(l, b).toHaveLength(6)
  })
})

describe('ce que les riders disent du parc', () => {
  it('chaque service et chaque année ont trois phrases, sans doublon', () => {
    expect(Object.keys(MORE_SEEN).sort()).toEqual(Object.keys(SEEN).sort())
    expect(Object.keys(MORE_THEME).sort()).toEqual(Object.keys(THEME).sort())
    const all = [...Object.values(PARK_TALK), ...Object.values(MORE_SEEN), ...Object.values(MORE_THEME)].flat().concat(Object.values(SEEN), Object.values(THEME))
    expect(new Set(all).size).toBe(all.length)
    for (const t of all) { expect(t.length, t).toBeLessThanOrEqual(115); expect(t).not.toMatch(/forêt|sapin|neige|vache/) }
  })
  it('deux riders voisins ne disent pas la même chose des toilettes', () => {
    const s = newGame()
    const says = (id: number) => thoughtsOf(s, { id, kind: 'debutant', phase: 'toCaisse', needs: [], sat: 70 } as unknown as Rider).find((t) => say('toilettes').includes(t))
    expect(new Set([1, 2, 3, 4, 5].map(says)).size).toBe(5)
  })
  it('ta descente : un indice et trois allures par passage, une fois par jour, jugée sur la lecture', () => {
    for (const st of Object.values(CLUES)) for (const l of st) { expect(new Set(l).size).toBe(12); for (const t of l) expect(t.length, t).toBeLessThanOrEqual(95) }
    for (const l of [...Object.values(OUTCOMES), ...FINISH]) for (const t of l) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame(), id = PISTES[0].id
    s.pistes[id].slots = s.pistes[id].slots.map(() => null)
    expect(canDescend(s, id)).toBe(false)
    s.pistes[id].slots = s.pistes[id].slots.map((_, i) => ['virage', 'bosses', 'table', 'racines'][i % 4])
    const rights = new Set<number>()
    for (let d = 1; d <= 30; d++) { s.totalDays = d; for (const p of descent(s, id)) rights.add(p.right) }
    expect(rights.size).toBe(3)
    for (const [w, list] of Object.entries(ENCOUNTERS)) {
      expect(new Set(list.map((m) => m.right)).size, w).toBe(3)
      for (const m of list) {
        expect(exists(m.img), m.img).toBe(true)
        for (const t of [m.clue, m.good, m.bad]) expect(t.length, t).toBeLessThanOrEqual(125)
        for (const l of m.lines) expect(l.length, l).toBeLessThanOrEqual(44)
      }
    }
    for (let d = 1; d <= 30; d++) { s.totalDays = d; const run = descent(s, id); expect(run.filter((p) => p.meet).length).toBe(1); expect(run[0].meet).toBeUndefined() }
    // les retrouvailles : deux scènes de plus par animal, l'une après l'autre
    const animals = Object.values(ENCOUNTERS).flat().map((m) => m.img.replace('animaux/', ''))
    expect(Object.keys(AGAIN).sort()).toEqual([...animals].sort())
    const more = Object.values(AGAIN).flat()
    expect(new Set([...more, ...Object.values(ENCOUNTERS).flat()].map((m) => m.clue)).size).toBe(animals.length * 3)
    for (const m of more) {
      for (const t of [m.clue, m.good, m.bad]) expect(t.length, t).toBeLessThanOrEqual(125)
      for (const l of m.lines) expect(l.length, l).toBeLessThanOrEqual(44)
    }
    for (const r of [0, 1, 2]) expect(more.filter((m) => m.right === r).length).toBeGreaterThanOrEqual(12)
    s.totalDays = 5
    const animal = descent(s, id).find((p) => p.meet)!, clues = [0, 1, 2, 3].map((n) => { s.content.counters['rencontre:' + animal.img] = n; return descent(s, id).find((p) => p.meet)!.clue })
    expect(clues).toEqual([animal.clue, ...AGAIN[animal.img.replace('animaux/', '')].map((m) => m.clue), animal.clue])
    delete s.content.counters['rencontre:' + animal.img]
    const run = descent(s, id), gems = s.gems
    expect(finishDescent(s, id, run.map(() => 7))).toBeNull()
    const good = finishDescent(s, id, run.map((p) => p.right))!
    expect(good.medal).toBe(0); expect(good.first).toBe(true); expect(good.time).toBeLessThan(good.shaper); expect(s.gems - gems).toBe(3)
    expect(good.title).toBe(PILOT[0][1]); expect(hasMet(s, run.find((p) => p.meet)!.img)).toBe(true)
    expect(finishDescent(s, id, run.map((p) => p.right))).toBeNull()
    s.totalDays = 6
    const bad = finishDescent(s, id, descent(s, id).map((p) => (p.right ? 0 : 2)))!
    expect(bad.medal).toBe(2); expect(bad.time).toBeGreaterThan(bad.shaper)
    expect([descents(s), cleanDescents(s)]).toEqual([2, 1])
    s.content.counters['descente-or:' + id] = 20
    expect(pilotRank(s, id)).toBe(PILOT.length)
    for (const [, , l] of PILOT) expect(l.length, l).toBeLessThanOrEqual(100)
    // « à fond » : ouvert à trois sans-faute, compte double, et un titre sauté d’un pas est quand même donné
    s.content.counters['descente-or:' + id] = FAST_FROM - 1
    expect(fastOpen(s)).toBe(false)
    s.totalDays = 7
    const fast = finishDescent(s, id, descent(s, id).map((p) => p.right), undefined, null, true)!
    expect([fast.title, fast.gems, cleanDescents(s), fastOpen(s)]).toEqual([PILOT[1][1], 3, FAST_FROM + 1, true])
    for (const p of descent(s, id)) expect(hesitate(p)).not.toBe(p.right)
  })
  it('les champions défient le patron : un chacun, un jour sur trois, les jamais battus d’abord', () => {
    expect(Object.keys(RIVALS).sort()).toEqual(RACERS.map((a) => a.id).sort())
    expect(Object.keys(REMATCH).sort()).toEqual(Object.keys(RIVALS).sort())
    for (const r of [...Object.values(RIVALS), ...Object.values(REMATCH)]) for (const t of [r.dare, r.beaten, r.wins]) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame(), id = PISTES[0].id
    s.pistes[id].slots = s.pistes[id].slots.map((_, i) => ['virage', 'bosses', 'table', 'racines'][i % 4])
    s.totalDays = 3
    expect(rivalToday(s)).toBeNull() // il faut d'abord un sans-faute
    s.content.counters['descente-or:' + id] = 1
    let again = 0
    for (let d = 1; d <= RACERS.length * RIVAL_EVERY * 1.5; d++) {
      s.totalDays = d
      const r = rivalToday(s), gems = s.gems
      expect(!!r, String(d)).toBe(d % RIVAL_EVERY === 0)
      const end = finishDescent(s, id, descent(s, id).map((p) => p.right))!
      expect(end.won).toBe(true); expect(s.gems - gems).toBe(end.gems)
      if (r?.again) { again++; expect(r.dare).toBe(REMATCH[r.id].dare); expect(r.margin).toBeLessThanOrEqual(REMATCH_MARGIN) }
      if (r) { expect(isBeaten(s, r.id)).toBe(true); expect(end.text).toContain(r.beaten) }
    }
    expect(rivalsBeaten(s)).toBe(RACERS.length)
    expect(again).toBeGreaterThanOrEqual(7)
    expect(freshWin(s)).toBe(RACERS[s.content.counters['champion-qui']].name)
    expect(lastDescent(s)).toEqual({ medal: 0, piste: PISTES[0].name })
    expect(ANGLES.find((a) => a.id === 'patron-champion')!.when(s, null as never)).toBe(true)
    s.totalDays = 60
    const lost = finishDescent(s, id, descent(s, id).map((p) => (p.right ? 0 : 2)))!
    expect(lost.won).toBe(false); expect(lost.time).toBeGreaterThan(lost.shaper)
  })
  it('le diagnostic : trois vélos par jour, toutes les pannes avant qu’une revienne, la bonne réponse change de place', () => {
    expect(new Set(FAULTS.map((f) => f.id)).size).toBe(FAULTS.length)
    for (const f of FAULTS) {
      expect(new Set(f.fix).size).toBe(3)
      for (const t of f.fix) expect(t.length, t).toBeLessThanOrEqual(44)
      for (const t of [f.say, f.why]) expect(t.length, t).toBeLessThanOrEqual(120)
    }
    for (const t of VERDICTS.flat()) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame(), seen = new Set<string>(), places = [0, 0, 0]
    expect(finishRepairs(s, bikes(s), [0, 0, 0])).toBeNull() // pas d'atelier
    Object.values(s.lots)[0].building = 'atelier'; Object.values(s.lots)[0].buildLeft = 0
    for (let d = 0; d < FAULTS.length / BIKES_A_DAY; d++) { s.totalDays = d; for (const b of bikes(s)) { seen.add(b.fault.id); places[b.right]++; expect(b.options[b.right]).toBe(b.fault.fix[0]) } }
    expect(seen.size).toBe(FAULTS.length)
    for (const n of places) expect(n).toBeGreaterThanOrEqual(5)
    const run = bikes(s), gems = s.gems
    expect(finishRepairs(s, run, run.map((b) => b.right))).toMatchObject({ good: 3, gems: 3 })
    expect([s.gems - gems, bikesFixed(s), repairsDone(s)]).toEqual([3, 3, true])
    expect(finishRepairs(s, run, [0, 0, 0])).toBeNull()
  })
  it('les carnets : chaque panne et chaque geste dans un seul chapitre, et une page par bonne réponse', () => {
    expect(NOTEBOOKS.atelier.chapters.flatMap((c) => c.ids).sort()).toEqual(FAULTS.map((f) => f.id).sort())
    expect(NOTEBOOKS.secours.chapters.flatMap((c) => c.ids).sort()).toEqual(WOUNDS.map((f) => f.id).sort())
    expect(new Set([...FAULTS, ...WOUNDS].map((f) => f.id)).size).toBe(FAULTS.length + WOUNDS.length)
    for (const c of [...NOTEBOOKS.atelier.chapters, ...NOTEBOOKS.secours.chapters]) { expect(c.full.length, c.name).toBeLessThanOrEqual(120); expect(c.full).not.toMatch(/['"]/) }
    const s = newGame(), [a, b] = Object.values(s.lots)
    a.building = 'atelier'; b.building = 'secours'; a.buildLeft = b.buildLeft = 0
    const run = bikes(s)
    expect(finishRepairs(s, run, run.map((x, i) => i ? x.right : (x.right + 1) % 3))).toMatchObject({ good: 2, learnt: 2 })
    expect([notebook(s, 'atelier'), notebook(s, 'secours'), isLearnt(s, run[0].fault.id)]).toEqual([[2, FAULTS.length], [0, WOUNDS.length], false])
    for (let d = 1; d <= FAULTS.length / 3 + 1; d++) { s.totalDays = d; for (const id of ['atelier', 'secours'] as const) { const r = bikes(s, id); finishRepairs(s, r, r.map((x) => x.right), id) } }
    for (const id of ['carnet45', 'secours30']) { const [got, all] = OBJECTIVES.find((o) => o.id === id)!.progress(s); expect(got, id).toBe(all) }
  })
  it('le coup de feu : trois commandes de plus en plus longues, à servir de mémoire, une fois par jour', () => {
    for (const x of EATERS) for (const t of [x.hello, x.happy, x.sorry]) expect(t.length, t).toBeLessThanOrEqual(85)
    for (const t of SERVICE.flat()) expect(t.length, t).toBeLessThanOrEqual(90)
    const trios = COUNTER.flatMap((c) => [...c.sets, ...Object.values(c.local ?? {})])
    expect(new Set(trios.flat()).size).toBe(trios.length * 3)
    for (const t of trios.flat()) expect(t.length, t).toBeLessThanOrEqual(42)
    for (const c of COUNTER) if (c.local) expect(Object.keys(c.local).sort()).toEqual(['alpes', 'canyon', 'ile'])
    expect(new Set(EATERS.map((x) => x.who)).size).toBe(EATERS.length)
    const s = newGame(), texts = new Set<string>()
    for (let d = 0; d < 40; d++) {
      s.totalDays = d
      const run = orders(s)
      expect(run.map((o) => o.lines.length)).toEqual(ORDER_SIZES)
      expect(new Set(run.map((o) => o.eater.who)).size).toBe(3)
      for (const o of run) { texts.add(o.text); expect(new Set(o.lines.map((l) => l.items[0])).size).toBe(o.lines.length); for (const l of o.lines) expect(o.text).toContain(l.items[l.right]) }
    }
    expect(texts.size).toBeGreaterThan(115)
    // celui qui se ravise : la bonne réponse est celle qu'il dit en dernier
    const changed = [...texts].filter((t) => CHANGES.some((c) => t.includes(c)))
    expect(changed).toHaveLength(30)
    s.totalDays = 1
    const [first] = orders(s), end = first.text.split(CHANGES[0] + ' ')[1].slice(0, -1)
    expect(first.lines.some((l) => l.items[l.right] === end)).toBe(true)
    const run = orders(s), right = run.map((o) => o.lines.map((l) => l.right))
    expect(finishOrders(s, run, right)).toBeNull() // pas de snack
    Object.values(s.lots)[0].building = 'snack'; Object.values(s.lots)[0].buildLeft = 0
    expect(orderRight(run[0], right[0].map((c) => (c + 1) % 3))).toBe(false)
    expect(finishOrders(s, run, right)).toMatchObject({ good: 3, gems: 3 })
    expect([ordersServed(s), ordersDone(s), finishOrders(s, run, right)]).toEqual([3, true, null])
    // le mur du snack : une serviette par client bien servi, une seule fois
    expect([napkinsUp(s), run.every((o) => napkinUp(s, EATERS.indexOf(o.eater)))]).toEqual([3, true])
    for (const x of EATERS) { expect(x.napkin.length, x.who).toBeLessThanOrEqual(150); expect(x.napkin).not.toMatch(/['"]/); expect(files.has(`/public/art/${x.img}.png`), x.img).toBe(true) }
    for (let d = 2; d <= 1 + EATERS.length / 3; d++) { s.totalDays = d; const r = orders(s); expect(finishOrders(s, r, r.map((o, i) => o.lines.map((l) => i ? l.right : (l.right + 1) % 3)))!.napkins).toBe(d === 1 + EATERS.length / 3 ? 0 : 2) }
    for (let d = 20; d < 20 + EATERS.length / 3; d++) { s.totalDays = d; const r = orders(s); finishOrders(s, r, r.map((o) => o.lines.map((l) => l.right))) }
    expect(OBJECTIVES.find((o) => o.id === 'serviettes24')!.progress(s)).toEqual([EATERS.length, EATERS.length])
  })
  it('à toi de jouer : seulement ce qui existe au parc, coché une fois fait, et la piste la moins maîtrisée d’abord', () => {
    const s = newGame(), [a, b] = PISTES
    for (const p of PISTES) s.pistes[p.id].slots = s.pistes[p.id].slots.map(() => null)
    expect(gamesToday(s)).toEqual([])
    for (const p of [a, b]) { s.pistes[p.id].open = true; s.pistes[p.id].slots = s.pistes[p.id].slots.map(() => 'bosses') }
    s.content.counters['descente-or:' + a.id] = 1; s.totalDays = 1
    expect(nextTrail(s)).toBe(b.id)
    const lots = Object.values(s.lots)
    lots[0].building = 'atelier'; lots[1].building = 'snack'; lots[0].buildLeft = lots[1].buildLeft = 0
    expect(gamesToday(s).map((g) => [g.id, g.done])).toEqual([['descente', false], ['atelier', false], ['snack', false]])
    for (const g of gamesToday(s)) expect(exists(g.img), g.img).toBe(true)
    finishDescent(s, b.id, descent(s, b.id).map((p) => p.right))
    expect(gamesToday(s)[0]).toMatchObject({ id: 'descente', done: true })
    for (let d = 0; d < 5; d++) { s.totalDays = d; expect(gamesRest(s).length).toBeLessThanOrEqual(100) }
  })
  it('le bon geste : trois blessés par jour au poste de secours, à part de l’atelier', () => {
    expect(new Set(WOUNDS.map((f) => f.id)).size).toBe(WOUNDS.length)
    for (const f of WOUNDS) {
      expect(new Set(f.fix).size).toBe(3)
      for (const t of f.fix) expect(t.length, t).toBeLessThanOrEqual(44)
      for (const t of [f.say, f.why]) expect(t.length, t).toBeLessThanOrEqual(120)
    }
    for (const t of AID_WORDS.flat()) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame(), seen = new Set<string>(), places = [0, 0, 0]
    for (let d = 0; d < WOUNDS.length / 3; d++) { s.totalDays = d; for (const b of bikes(s, 'secours')) { seen.add(b.fault.id); places[b.right]++ } }
    expect(seen.size).toBe(WOUNDS.length)
    for (const n of places) expect(n).toBeGreaterThanOrEqual(3)
    const run = bikes(s, 'secours'), right = run.map((b) => b.right)
    expect(finishRepairs(s, run, right, 'secours')).toBeNull()
    Object.values(s.lots)[0].building = 'secours'; Object.values(s.lots)[0].buildLeft = 0
    expect(gamesToday(s).find((g) => g.id === 'secours')).toMatchObject({ done: false })
    expect(finishRepairs(s, run, right, 'secours')).toMatchObject({ good: 3, gems: 3 })
    expect([bikesFixed(s, 'secours'), bikesFixed(s), repairsDone(s, 'secours'), repairsDone(s)]).toEqual([3, 0, true, false])
  })
  it('la bonne photo : trois sujets par jour à trouver et à cadrer, au studio', () => {
    for (const [world, list] of Object.entries(VIEWS)) {
      const all = list.flatMap((x) => x.subjects)
      expect(new Set(all.map((x) => x.title)).size, world).toBe(42)
      for (const x of all) { expect(x.say.length, x.say).toBeLessThanOrEqual(75); expect(x.title.length, x.title).toBeLessThanOrEqual(40) }
      for (const scene of list) {
        expect(exists(scene.img), scene.img).toBe(true)
        // un même cadrage ne doit jamais convenir à deux demandes
        for (const a of scene.subjects) for (const b of scene.subjects) if (a !== b) expect(framed({ scene, subject: a }, b), a.say).toBe(false)
      }
    }
    for (const t of PRINTS.flat()) expect(t.length, t).toBeLessThanOrEqual(90)
    const s = newGame(), seen = new Set<string>()
    for (let d = 0; d < 14; d++) { s.totalDays = d; const run = shots(s); expect(new Set(run.map((r) => r.scene.img)).size).toBe(3); for (const r of run) seen.add(r.subject.title) }
    expect(seen.size).toBe(42)
    expect(keepIn({ x: -5, y: NaN }, 1)).toEqual({ x: 17, y: 50 })
    const run = shots(s), right = run.map((r) => ({ x: r.subject.x, y: r.subject.y }))
    expect(gap(run[0], right[0])).toBe(0)
    const shot = { scene: VIEWS.alpes[0], subject: { x: 50, y: 50, say: '', title: '' } }
    expect(missed(shot, { x: 36, y: 50 })).toContain('dépasse du cadre, à droite')
    expect(missed(shot, { x: 50, y: 82 })).toContain('plus en haut')
    expect(finishPhotos(s, run, right)).toBeNull() // pas de studio
    Object.values(s.lots)[0].building = 'photo'; Object.values(s.lots)[0].buildLeft = 0
    expect(gamesToday(s).find((g) => g.id === 'photo')).toMatchObject({ done: false })
    expect(finishPhotos(s, run, right)).toMatchObject({ good: 3, gems: 3 })
    expect([photosTaken(s), photosDone(s), finishPhotos(s, run, right)]).toEqual([3, true, null])
    // l'album garde le meilleur cadrage de chaque sujet
    const page = ALBUM.find((p) => p.id === 'cliches')!, t = newGame()
    Object.values(t.lots)[0].building = 'photo'; Object.values(t.lots)[0].buildLeft = 0
    const [r] = shots(t), rest = shots(t).slice(1).map(() => ({ x: 50, y: 50 })), key = String(ALL_SHOTS.findIndex((x) => x.subject === r.subject))
    const off = (d: number) => ({ x: keepIn(r.subject, r.scene.ratio).x + d, y: r.subject.y })
    expect([page.items.length, page.found(t, key)]).toEqual([42, false])
    finishPhotos(t, shots(t), [off(-7), ...rest]); const first = keptPhoto(t, r)!
    expect(page.found(t, key)).toBe(true); expect(photoBack(t, r)).toContain('repasse me voir')
    t.totalDays += 14; finishPhotos(t, shots(t), [off(-8), ...rest]); expect(keptPhoto(t, r)).toEqual(first)
    t.totalDays += 14; finishPhotos(t, shots(t), [off(-1), ...rest]); expect(photoBack(t, r)).toContain('étoile')
  })
  it('sous la boue : trois objets par jour à reconnaître, chacun avec ses deux sosies', () => {
    expect(Object.keys(MUD).sort()).toEqual(ALL_ITEMS.map((x) => x.id).sort())
    for (const [id, m] of Object.entries(MUD)) {
      expect(new Set([id, ...m.like]).size, id).toBe(3)
      for (const x of m.like) expect(ALL_ITEMS.some((i) => i.id === x), x).toBe(true)
      expect(m.said.length, m.said).toBeLessThanOrEqual(90)
    }
    for (const t of [...MUD_WRONG, ...WASHED.flat()]) expect(t.length, t).toBeLessThanOrEqual(90)
    const s = newGame(), seen = new Set<string>(), places = [0, 0, 0]
    for (let d = 0; d < 8; d++) { s.totalDays = d; for (const l of lumps(s)) { seen.add(l.item.id); places[l.right]++; expect(l.options[l.right]).toBe(l.item) } }
    expect(seen.size).toBe(24)
    for (const n of places) expect(n).toBeGreaterThanOrEqual(3)
    const run = lumps(s), right = run.map((l) => l.right)
    expect(finishMud(s, run, right)).toBeNull() // pas de lavage
    Object.values(s.lots)[0].building = 'lavage'; Object.values(s.lots)[0].buildLeft = 0
    expect(gamesToday(s).find((g) => g.id === 'lavage')).toMatchObject({ done: false })
    expect(finishMud(s, run, right)).toMatchObject({ good: 3, gems: 3 })
    expect([mudWashed(s), mudDone(s), finishMud(s, run, right)]).toEqual([3, true, null])
  })
  it('la frise : trois dates par jour à ranger, jamais deux trop proches', () => {
    expect(new Set(FACTS.map((f) => f.year)).size).toBe(FACTS.length)
    for (const f of FACTS) { expect(f.what.length, f.what).toBeLessThanOrEqual(62); expect(f.note.length, f.note).toBeLessThanOrEqual(90); expect(dateOf(f)).toContain(String(f.year)); expect(f.what).not.toMatch(/\d{4}/) }
    for (const t of LABELS.flat()) expect(t.length, t).toBeLessThanOrEqual(90)
    const s = newGame(), seen = new Set<number>(), places = new Set<number>()
    for (let d = 0; d < FACTS.length; d++) {
      s.totalDays = d
      const run = facts(s), years = laid(run, 4).map((f) => f.year)
      for (let i = 1; i < 4; i++) { expect(years[i] - years[i - 1]).toBeGreaterThanOrEqual(APART); seen.add(run[i].year); places.add(rightGap(run, i)) }
    }
    expect([seen.size, places.size]).toEqual([FACTS.length, 4])
    const run = facts(s), right = [1, 2, 3].map((n) => rightGap(run, n))
    expect(finishTimeline(s, run, right)).toBeNull() // pas de musée
    Object.values(s.lots)[0].building = 'musee'; Object.values(s.lots)[0].buildLeft = 0
    expect(gamesToday(s).find((g) => g.id === 'musee')).toMatchObject({ done: false })
    expect(finishTimeline(s, run, right)).toMatchObject({ good: 3, gems: 3 })
    expect([datesPlaced(s), timelineDone(s), finishTimeline(s, run, right)]).toEqual([3, true, null])
  })
  it('les versions corsées : dès le deuxième titre, plus dures, et chaque réussite compte double', () => {
    for (const t of Object.values(HARD)) expect(t.length, t).toBeLessThanOrEqual(80)
    const s = newGame(), c = s.content.counters, lots = Object.values(s.lots)
    ;(['snack', 'photo', 'lavage', 'musee'] as const).forEach((b, i) => { lots[i].building = b; lots[i].buildLeft = 0 })
    expect(hardOpen(s, 'snack')).toBe(false)
    c.commandes = 15
    c['velos-soignes'] = 15
    expect(PLAYS.filter((x) => hardOpen(s, x)).sort()).toEqual(['atelier', 'snack'])
    expect(Object.keys(HARD).sort()).toEqual(PLAYS.filter((x) => x !== 'secours').sort()) // aux premiers secours, on ne tend pas de piège
    for (let d = 0; d < 60; d++) {
      s.totalDays = d
      const run = orders(s, true), cards = facts(s, true), years = cards.map((f) => f.year)
      expect(run.map((o) => o.lines.length)).toEqual(ORDER_SIZES.map((n) => n + 1))
      expect(run.filter((o) => CHANGES.some((x) => o.text.includes(x)))).toHaveLength(2)
      for (const o of run) for (const l of o.lines) expect(o.text).toContain(l.items[l.right])
      expect(new Set(years).size).toBe(4)
      expect(FACTS.filter((f) => f.year >= Math.min(...years) && f.year <= Math.max(...years)).length).toBeLessThanOrEqual(6)
    }
    // le diagnostic corsé : quatre réponses différentes, et la bonne change de place
    expect(Object.keys(CLOSE_CALLS).sort()).toEqual(FAULTS.map((f) => f.id).sort())
    const places = [0, 0, 0, 0]
    for (let d = 0; d < FAULTS.length / 3; d++) {
      s.totalDays = d
      for (const b of bikes(s, 'atelier', true)) { expect(new Set(b.options).size, b.fault.id).toBe(4); expect(b.options[b.right]).toBe(b.fault.fix[0]); places[b.right]++ }
    }
    for (const n of places) expect(n).toBeGreaterThanOrEqual(6)
    expect(bikes(s, 'secours', true)).toEqual(bikes(s, 'secours'))
    lots[4].building = 'atelier'; lots[4].buildLeft = 0
    const sick = bikes(s, 'atelier', true)
    expect(finishRepairs(s, sick, sick.map((b) => b.right), 'atelier', true)).toMatchObject({ good: 3, gems: 3 })
    expect(bikesFixed(s)).toBe(21)
    const run = orders(s, true)
    expect(finishOrders(s, run, run.map((o) => o.lines.map((l) => l.right)), true)).toMatchObject({ good: 3, gems: 3 })
    expect(ordersServed(s)).toBe(21)
    const dates = facts(s, true)
    expect(finishTimeline(s, dates, [1, 2, 3].map((n) => rightGap(dates, n)), true)).toMatchObject({ good: 3, gems: 3 })
    expect(datesPlaced(s)).toBe(6)
    const pics = shots(s), near = pics.map((r) => { const p = keepIn(r.subject, r.scene.ratio); return { x: p.x > 50 ? p.x - 7 : p.x + 7, y: p.y } })
    expect(pics.map((r, i) => [framed(r, near[i]), framed(r, near[i], true)])).toEqual([[true, false], [true, false], [true, false]])
    expect(missed(pics[0], near[0])).toContain('corsé')
    expect(finishPhotos(s, pics, near, true)).toMatchObject({ good: 0, gems: 0 })
    const mud = lumps(s)
    expect(finishMud(s, mud, mud.map((l) => l.right), true)).toMatchObject({ good: 3, gems: 3 })
    expect(mudWashed(s)).toBe(6)
  })
  it('les métiers du joueur : un titre par palier, annoncé une seule fois', () => {
    expect(Object.keys(CRAFTS).sort()).toEqual(Object.keys(NOTE).sort())
    const all = Object.values(CRAFTS).flat()
    expect(new Set(all.map(([t]) => t)).size).toBe(all.length)
    for (const [t, l] of all) { expect(t.length, t).toBeLessThanOrEqual(30); expect(l.length, l).toBeLessThanOrEqual(90) }
    for (const list of Object.values(CRAFTS)) expect(list).toHaveLength(CRAFT_AT.length)
    const s = newGame(), c = s.content.counters
    expect([craftRank(s, 'photo'), craftTitle(s, 'photo'), craftWon(s, 'photo', 0)]).toEqual([0, null, null])
    expect(craftGoal(s, 'photo')).toBe('Encore 5 réussites avant ton premier titre.')
    c.cliches = 6
    expect(craftWon(s, 'photo', 3)?.title).toBe(CRAFTS.photo[0][0]); expect(craftWon(s, 'photo', 1)).toBeNull()
    c.cliches = 14; expect(craftGoal(s, 'photo')).toContain('Encore 1 réussite avant')
    c.cliches = 999; expect(craftGoal(s, 'photo')).toContain(CRAFTS.photo[4][0])
    // les riders en parlent dès le deuxième titre, et l'album les garde
    for (const l of Object.values(CRAFT_TALK).flat()) expect(l.length, l).toBeLessThanOrEqual(100)
    const said = new Set(Array.from({ length: 60 }, (_, id) => dayTalk(s, { id })).flat())
    expect(CRAFT_TALK.photo.some((l) => said.has(l))).toBe(true); expect(CRAFT_TALK.snack.some((l) => said.has(l))).toBe(false)
    const page = ALBUM.find((p) => p.id === 'titres')!
    expect([page.items.length, pageCount(s, page)]).toEqual([PLAYS.length * 5, 5])
  })
  it('le soir reparle de ce que l’on a joué dans la journée, selon le résultat', () => {
    const all = Object.values(PLAYED).flatMap((m) => Object.values(m).flat())
    expect(new Set(all).size).toBe(72)
    for (const t of all) expect(t.length, t).toBeLessThanOrEqual(110)
    const s = newGame(), heard = new Set<string>()
    s.totalDays = 2
    expect(playedWord(s)).toBeNull()
    for (const [i, b] of (['atelier', 'snack', 'secours'] as const).entries()) { Object.values(s.lots)[i].building = b; Object.values(s.lots)[i].buildLeft = 0 }
    for (let d = 2; d <= 24; d++) {
      s.totalDays = d
      finishRepairs(s, bikes(s), bikes(s).map((b) => b.right))
      finishRepairs(s, bikes(s, 'secours'), bikes(s, 'secours').map((b) => (b.right + 1) % 3), 'secours')
      finishOrders(s, orders(s), orders(s).map((o) => o.lines.map((l) => l.right)))
      const w = playedWord(s)
      expect(!!w).toBe(d % 2 === 0)
      if (w) { heard.add(w.text); expect(exists(w.img), w.img).toBe(true) }
    }
    expect(heard.size).toBe(9)
    expect([...heard].filter((t) => PLAYED.secours[0].includes(t))).toHaveLength(3)
    s.totalDays = 26
    expect(playedWord(s)).toBeNull() // rien joué aujourd'hui
  })
})

describe('les bonnes résolutions', () => {
  const eve = new Date(2026, 11, 31), week = (s: GameState, ok: boolean) => { for (let i = 0; i < VOW_DAYS; i++) { s.totalDays++; s.today.satisfaction = ok || i < 4 ? 90 : 20; checkVow(s) } }
  it('du 29 décembre au 17 janvier, annoncées une fois par hiver', () => {
    expect([new Date(2026, 11, 28), new Date(2026, 11, 29), eve, new Date(2027, 0, 17, 23), new Date(2027, 0, 18), new Date(2027, 5, 1)].map(vowYear)).toEqual([0, 2027, 2027, 2027, 0, 0])
    const s = newGame()
    s.news = []
    inviteVow(s, eve)
    expect(s.news).toHaveLength(0)
    s.totalDays = 4
    inviteVow(s, eve)
    inviteVow(s, new Date(2027, 0, 2))
    expect(s.news).toHaveLength(1)
    inviteVow(s, new Date(2028, 0, 2))
    expect(s.news).toHaveLength(2)
  })
  it('une à la fois, trois par hiver, jamais deux fois la même, deux écarts permis', () => {
    const s = newGame()
    s.totalDays = 4
    s.news = []
    expect(takeVow(s, eve, 'chien')).toBe(false) // pas encore de chien
    expect(takeVow(s, eve, 'sourire')).toBe(true)
    expect(takeVow(s, eve, 'rateau')).toBe(false)
    const gems = s.gems
    week(s, true)
    expect([activeVow(s), s.gems - gems, vowCount(s, eve)]).toEqual([null, VOW_GEMS.kept, { done: 1, kept: 1 }])
    expect(vowChoices(s, eve).map((v) => v.id)).not.toContain('sourire')
    expect(takeVow(s, eve, 'tirelire')).toBe(true)
    for (let i = 0; i < VOW_DAYS; i++) { s.totalDays++; checkVow(s) } // l'argent n'a pas bougé
    expect(vowCount(s, eve)).toEqual({ done: 2, kept: 1 })
    expect(takeVow(s, eve, 'coffre')).toBe(true)
    for (let i = 0; i < VOW_DAYS; i++) { s.totalDays++; s.today.lost = i < 2 ? 50 : 0; checkVow(s) }
    expect(vowCount(s, new Date(2027, 1, 1))).toEqual({ done: VOWS_A_YEAR, kept: 2 })
    expect(vowChoices(s, eve)).toEqual([])
    expect(vowChoices(s, new Date(2027, 11, 30)).map((v) => v.id)).toContain('sourire')
    expect(s.news.map((n) => n.title)).toEqual(['Résolution tenue', 'Une résolution qui a vécu', 'Résolution tenue'])
  })
  it('des textes pour toutes les montagnes, et une sauvegarde abîmée ne bloque rien', () => {
    for (const v of VOWS) {
      expect(files, v.id).toContain(img(v.img))
      expect(v.name.length, v.name).toBeLessThanOrEqual(45)
      for (const t of [v.name, v.rule, v.kept, v.missed]) { expect(t, t).not.toMatch(/['"]|sapin|vache|neige|forêt|vallée/i); expect(t.length, t).toBeLessThanOrEqual(150) }
    }
    const s = newGame()
    s.totalDays = 4
    for (const x of [NaN, -3, 99, Infinity]) { s.content.counters['resolution:choix'] = x; checkVow(s); expect(activeVow(s)).toBeNull() }
  })
})

describe('le film de l’année', () => {
  const eve = new Date(2026, 11, 31)
  const played = () => {
    const s = newGame()
    s.totalDays = 40; s.stats.riders = 5200; s.news = []
    s.content.counters['descentes:lac'] = 300; s.pistes.lac.open = true
    s.stars.star3 = { visits: 2, review: 'Trop bien !' }
    return s
  }
  it('du 27 décembre au 10 janvier, et pas dans un parc tout neuf', () => {
    expect([new Date(2026, 11, 26), new Date(2026, 11, 27), eve, new Date(2027, 0, 10), new Date(2027, 0, 11)].map(retroYear)).toEqual([0, 2026, 2026, 2026, 0])
    const s = newGame()
    s.totalDays = RETRO_FROM_DAY - 1
    expect([retro(s, eve), closeRetro(s, eve)]).toEqual([[], 0])
    s.totalDays = RETRO_FROM_DAY
    const all = retro(s, eve)
    expect(all.length).toBeGreaterThanOrEqual(4)
    for (const x of all) { expect(files, x.big).toContain(img(x.img)); expect(x.big + x.text).not.toMatch(/undefined|NaN/) }
  })
  it('les comptes sont figés, puis repartent l’année suivante', () => {
    const s = played(), before = retro(s, eve).map((x) => x.big), gems = s.gems
    expect(before[1]).toBe(`${(5200).toLocaleString('fr-FR')} visiteurs`)
    expect(before).toContain('Théo Rossi')
    inviteRetro(s, eve); inviteRetro(s, eve)
    expect(s.news).toHaveLength(1)
    expect([closeRetro(s, eve), closeRetro(s, new Date(2027, 0, 3)), s.gems - gems, retroSeen(s, eve)]).toEqual([RETRO_GEMS, 0, RETRO_GEMS, true])
    s.stats.riders += 100; s.totalDays += 2
    expect(retro(s, new Date(2027, 0, 3))[1].big).toBe(before[1])
    expect(retro(s, new Date(2027, 11, 30))[1].big).toBe('100 visiteurs')
  })
  it('chaque portrait tient sur l’écran et convient à toutes les montagnes', () => {
    for (const p of PORTRAITS) {
      expect(files, p.id).toContain(img(p.img))
      expect(p.text.length, p.id).toBeLessThanOrEqual(170)
      expect(p.big + p.text, p.id).not.toMatch(/['"]|sapin|vache|neige|forêt|vallée/i)
      const v = p.share(played())
      expect(Number.isFinite(v) && v >= 0, p.id).toBe(true)
    }
  })
})

describe('les scènes au décor de chaque montagne', () => {
  it('chaque scène repeinte existe pour le canyon et pour l’île', () => {
    for (const x of LOCAL_SCENES) for (const w of ['canyon', 'ile'] as const) {
      expect(sceneHere('histoires/' + x, w)).toBe(`histoires/${x}-${w}`)
      expect(exists(sceneHere('histoires/' + x, w)), x + ' ' + w).toBe(true)
    }
  })
  it('les décisions que tout le monde rencontre sont racontées autrement au canyon et sur l’île, avec les mêmes effets', () => {
    expect(Object.keys(WORDS_HERE.canyon).sort()).toEqual(Object.keys(WORDS_HERE.ile).sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(STAR_WORDS[w]).sort()).toEqual([...STARS.map((x) => 'retour-' + x.id), ...DILEMMAS.filter((d) => d.id.startsWith('duo-')).map((d) => d.id)].sort())
    const visits = [...GROUP_DILEMMAS.filter((d) => !d.world), ...MARGAUX_DILEMMAS].map((d) => d.id).filter((id) => !WORDS_HERE.ile[id])
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(GROUP_WORDS[w]).sort()).toEqual([...visits, 'exploit-treve'].sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(BUILDING_WORDS[w]).sort()).toEqual([...BUILDING_DILEMMAS, ...MORE_BUILDING_DILEMMAS].map((d) => d.id).sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(TRAIL_WORDS[w]).sort()).toEqual(TRAIL_DILEMMAS.filter((d) => !d.world).map((d) => d.id).sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(YEAR_WORDS[w]).sort()).toEqual([...THEME_DILEMMAS, ...RACE_DILEMMAS].map((d) => d.id).sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(CREW_WORDS[w]).sort()).toEqual([...LIFE_DILEMMAS.filter((d) => !d.id.startsWith('duo-')), ...TEAM_DILEMMAS].map((d) => d.id).sort())
    expect(Object.keys(DAY_WORDS.canyon).sort()).toEqual(Object.keys(DAY_WORDS.ile).sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(SEASON_WORDS[w]).sort()).toEqual(SEASON_DILEMMAS.filter((d) => (d.world?.includes(w) ?? true) && (d.id !== 'ane2' || w === 'canyon')).map((d) => d.id).sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(LEGACY_WORDS[w]).sort()).toEqual([...LEGACY_DILEMMAS, ...SEQUEL_DILEMMAS.filter((d) => !d.world && !WORDS_HERE[w][d.id])].map((d) => d.id).sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(SEQUEL_WORDS[w]).sort()).toEqual(MORE_SEQUELS.map((d) => d.id).sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(VISIT_WORDS[w])).toEqual(TRIP_DILEMMAS.map((d) => d.id))
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(DEED_WORDS[w]).sort()).toEqual([...RESTART_DILEMMAS, ...DEED_DILEMMAS, ...DILEMMAS.filter((d) => d.id.startsWith('rival-'))].map((d) => d.id).filter((id) => !WORDS_HERE[w][id] && !GROUP_WORDS[w][id]).sort())
    for (const w of ['canyon', 'ile'] as const) expect(Object.keys(STAFF_WORDS[w]).sort()).toEqual(STAFF_DILEMMAS.map((d) => d.id).sort())
    const told = new Set<string>()
    for (const w of ['canyon', 'ile'] as const) for (const [id, x] of Object.entries({ ...WORDS_HERE[w], ...STAR_WORDS[w], ...STAFF_WORDS[w], ...GROUP_WORDS[w], ...BUILDING_WORDS[w], ...TRAIL_WORDS[w], ...YEAR_WORDS[w], ...CREW_WORDS[w], ...DAY_WORDS[w], ...SEASON_WORDS[w], ...LEGACY_WORDS[w], ...SEQUEL_WORDS[w], ...DEED_WORDS[w], ...VISIT_WORDS[w] })) {
      const d = dilemmaById(id)!, here = toldHere(d, w)
      expect(toldHere(d, 'alpes')).toBe(d)
      expect(x.ends?.length ?? d.choices.length, id).toBe(d.choices.length)
      expect(x.labels?.length ?? d.choices.length, id).toBe(d.choices.length)
      if (x.risk) expect(d.choices[0].risk, id).toBeTruthy()
      if (x.risks) for (const [i, c] of d.choices.entries()) { expect(!!x.risks[i], id + i).toBe(!!c.risk); expect(x.risks[i]?.length ?? 0, x.risks[i]).toBeLessThanOrEqual(170) }
      const deeds = (y: typeof d) => [y.id, y.img, y.level, y.once, y.choices.map((c) => [c.cost, c.out, c.risk?.chance, c.risk?.out])]
      expect(deeds(here)).toEqual(deeds(d))
      expect(here.title.length, here.title).toBeLessThanOrEqual(45)
      expect(here.text.length, here.text).toBeLessThanOrEqual(240)
      for (const c of here.choices) { expect(c.label.length, c.label).toBeLessThanOrEqual(45); expect(c.text.length, c.text).toBeLessThanOrEqual(170) }
      for (const t of [x.title, x.text, ...(x.ends ?? []), ...(x.risk ? [x.risk] : []), ...(x.risks ?? []).filter((r) => r !== undefined)]) {
        expect(t).not.toMatch(/['"]|vache|neige|forêt|vallée|marmotte/)
        expect(told.has(t) || t === d.title || t === d.text, t).toBe(false)
        told.add(t)
      }
    }
  })
  it('tout fichier repeint est bien déclaré', () => {
    for (const f of files) {
      const m = /histoires\/((?:(?:an|nouvelles|podium|rep)-(?!classique))?[a-z0-9]+)-(canyon|ile)\.png$/.exec(f)
      if (m) expect(LOCAL_SCENES, f).toContain(m[1])
    }
  })
  it('les photos à cadrer du canyon et de l’île gardent leur image : leurs sujets y sont placés au millimètre', () => {
    for (const w of ['canyon', 'ile'] as const) for (const x of PHOTO_SCENES[w]) expect(sceneHere(x.img, w)).toBe(x.img)
  })
  it('les Alpes et les autres images ne changent pas', () => {
    expect(sceneHere('histoires/duo', 'alpes')).toBe('histoires/duo')
    expect(sceneHere('histoires/lettre', 'canyon')).toBe('histoires/lettre')
    expect(sceneHere('ico-nuit', 'ile')).toBe('ico-nuit')
  })
})

describe('les dessins des activités', () => {
  it('chaque activité, rendez-vous et casse-tête a le sien, et aucun ne reste sans usage', () => {
    const used = new Set(['games.ts', 'outings.ts'].flatMap((f) => [...SOURCES[`/src/game/content/${f}`].matchAll(/'(jeux\/[a-z]+)'/g)].map((m) => m[1])))
    for (const p of PUZZLES) used.add('jeux/' + p.at)
    expect(used.size).toBe(21)
    for (const k of used) expect(exists(k), k).toBe(true)
    for (const f of files) if (f.includes('/art/jeux/')) expect(used.has(f.slice(12, -4)), f).toBe(true)
  })
})
const SOURCES = import.meta.glob<string>('/src/game/content/{games,outings}.ts', { query: '?raw', import: 'default', eager: true })

describe('les visages du comptoir', () => {
  it('chaque client du snack, du glacier et du public des excuses a le sien, et aucun ne sert deux fois', () => {
    const faces = [...EATERS, ...CRAVINGS, ...LISTENERS].map((x) => x.img)
    expect(new Set(faces).size).toBe(faces.length)
    for (const k of faces) { expect(k).toMatch(/^clients\//); expect(exists(k), k).toBe(true) }
  })
  it('à l’atelier et au secours : trois visages différents par jour, inquiets quand c’est grave', () => {
    const s = newGame()
    for (const id of ['atelier', 'secours'] as const) for (s.totalDays = 1; s.totalDays <= 60; s.totalDays++) {
      const run = bikes(s, id), faces = benchFaces(id, run, s.totalDays)
      expect(new Set(faces).size).toBe(3)
      for (const f of faces) expect(exists(f), f).toBe(true)
      run.forEach((b, i) => {
        const n = Number(faces[i].replace(/\D/g, ''))
        if (['arret', 'inconscient', 'etouffe'].includes(b.fault.id)) expect(WORRIED).toContain(n)
        if (/m’a (piqué|mordu)|suis (tombé|tout mou)|suis assis/.test(b.fault.say)) expect(MEN[id], b.fault.id).toContain(n)
      })
    }
  })
  it('aucun visage peint ne reste sans usage', () => {
    const used = new Set([...EATERS, ...CRAVINGS, ...LISTENERS].map((x) => x.img))
    for (const id of ['atelier', 'secours']) for (let i = 0; i < 12; i++) used.add(`clients/${id}${i}`)
    for (const f of files) if (f.includes('/art/clients/')) expect(used.has(f.slice(12, -4)), f).toBe(true)
  })
})

describe('bâtiments du canyon et de l’île', () => {
  it('chaque bâtiment y a sa présentation, sans rien changer d’autre', () => {
    const built = [...CONSTRUCTIBLES.map((b) => b.id as string), 'caisse', 'navette'].sort()
    const all = Object.values(BUILDINGS).map((b) => b.desc)
    expect(housesHere(BUILDINGS, 'alpes')).toBe(BUILDINGS)
    for (const w of ['canyon', 'ile'] as const) {
      expect(Object.keys(HOUSES_HERE[w]).sort()).toEqual(built)
      for (const [id, h] of Object.entries(HOUSES_HERE[w])) {
        expect(h.desc.length, h.desc).toBeLessThanOrEqual(125)
        expect(h.desc).not.toMatch(/['"%]|sapin|vache|neige|forêt|vallée|marmotte|chalet/)
        const before = BUILDINGS[id as keyof typeof BUILDINGS], now = housesHere(BUILDINGS, w)[id as keyof typeof BUILDINGS]
        expect({ ...now, name: '', desc: '' }).toEqual({ ...before, name: '', desc: '' })
        all.push(h.desc)
      }
    }
    expect(new Set(all).size).toBe(all.length)
  })
  it('les annonces qui reviennent n’expliquent plus le chemin après une saison', () => {
    expect([1, 28, 29, 300].map((totalDays) => knowsWay({ totalDays }))).toEqual([false, false, true, true])
    for (const x of CASE_ALONE) expect(x).toMatch(/^[A-Z].*\.$/)
    expect(new Set(CASE_ALONE).size).toBe(CASE_ALONE.length)
  })
})

describe('surnoms du parc et des bâtiments, au canyon et sur l’île', () => {
  const alien = /['"%]|sapin|vache|neige|forêt|vallée|marmotte|chalet|cime/
  it('quatre surnoms par bâtiment, tous différents', () => {
    expect(namesHere(HOUSE_NAMES, 'alpes')).toBe(HOUSE_NAMES)
    const all = Object.values(HOUSE_NAMES).flat() as string[]
    for (const w of ['canyon', 'ile'] as const) {
      expect(Object.keys(HOUSE_NAMES_HERE[w]).sort()).toEqual(Object.keys(HOUSES_HERE[w]).sort())
      for (const n of Object.values(HOUSE_NAMES_HERE[w]).flat()) { expect(n.length, n).toBeLessThanOrEqual(38); expect(n).not.toMatch(alien); all.push(n) }
    }
    expect(all.filter((n, i) => all.indexOf(n) !== i)).toEqual([])
  })
  it('un surnom par niveau, aux mêmes niveaux que dans les Alpes', () => {
    expect(ranksHere(RANKS, 'alpes')).toBe(RANKS)
    const words = RANKS.map((r) => r.word)
    for (const w of ['canyon', 'ile'] as const) {
      expect(RANKS_HERE[w].length).toBe(RANKS.length)
      expect(ranksHere(RANKS, w).map((r) => r.level)).toEqual(RANKS.map((r) => r.level))
      expect(new Set(RANKS_HERE[w].map(([n]) => n)).size).toBe(RANKS.length)
      for (const [n, word] of RANKS_HERE[w]) { expect(n.length, n).toBeLessThanOrEqual(36); expect(word.length, word).toBeLessThanOrEqual(95); expect(n + word).not.toMatch(alien); words.push(word) }
    }
    expect(new Set(words).size).toBe(words.length)
  })
})
