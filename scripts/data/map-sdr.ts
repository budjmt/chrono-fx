/**
 * The countries in the IMF's SDR scheme and the year each came in, for the map (docs/spec.md §4.6 W1).
 *
 * To April 1980, from the IMF's annual reports. 105 members took part from 1 January 1970; the ten that
 * did not were "Ethiopia, Iraq, Kuwait, Lebanon, the Libyan Arab Republic, Nepal, Portugal, Saudi Arabia,
 * Singapore, and Thailand" (Annual Report, 1970). Iraq, Nepal and Thailand came in in 1970 (1971), Portugal
 * in the year to April 1976 (1976), put at 1975, Ethiopia and Qatar in 1978 (1978), Lebanon, Libya, Saudi Arabia, Singapore
 * and the United Arab Emirates by the end of 1978 (1979), and Kuwait on 7 April 1980: "all 140 members of the
 * Fund were participants" (1980).
 *
 * Every member has been in it since, so later years are those of membership: the IMF's List of Members
 * (https://www.imf.org/external/np/sec/memdir/memdate.htm, as updated on 11 November 2024).
 */
import type { Year } from '../../src/lib/domain/types.js';

const JOINED: [year: Year, places: string][] = [
	[
		1970,
		`BE BO CA CO EG FR GR HN IS IN LU NL NO PH ZA GB US DO EC GT PY IR CL MX PE CR BR UY SV NI PA DK VE TR
		IT SY AU FI AT PK LK SE MM JP DE JO HT IL AF KR AR IE SD GH MY TN MA ES NG LA NZ CY LR TG SN SO SL TZ JM
		CI NE BF CM CF TD CG BJ GA MR TT MG DZ ML UG BI CD GN RW KE MW ZM GY ID GM BW LS MT MU SZ GQ KH`
	],
	[1970, 'IQ NP TH YE BB'],
	[1971, 'FJ OM WS'],
	[1972, 'BD BH RO'],
	[1973, 'BS'],
	[1975, 'GD PG PT'],
	[1976, 'KM VN'],
	[1977, 'GW SC ST'],
	[1978, 'MV SR SB CV DM DJ ET QA LB LY SA SG AE'],
	[1979, 'LC VC'],
	[1980, 'KW ZW CN'],
	[1981, 'BT VU'],
	[1982, 'AG BZ HU'],
	[1984, 'KN MZ'],
	[1985, 'TO'],
	[1986, 'KI PL'],
	[1989, 'AO'],
	[1990, 'BG NA CZ'],
	[1991, 'MN AL'],
	[1992, 'LT GE KG LV MH EE AM CH RU BY KZ MD UA AZ UZ TM SM BA HR MK SI'],
	[1993, 'SK TJ FM'],
	[1994, 'ER'],
	[1995, 'BN'],
	[1997, 'PW'],
	[2002, 'TL'],
	[2006, 'RS'],
	[2007, 'ME'],
	[2009, 'XK'],
	[2010, 'TV'],
	[2012, 'SS'],
	[2016, 'NR'],
	[2020, 'AD'],
	[2024, 'LI']
];

export const SDR_MEMBERS: [place: string, from: Year, to: Year | null][] = [
	...JOINED.flatMap(([year, places]) =>
		places.split(/\s+/).map((place): [string, Year, null] => [place, year, null])
	),
	// "On April 17, 1980, the Fund decided that the Government of the People's Republic of China
	// represents China in the Fund" (1980). Before, the government in Taiwan did.
	['TW', 1970, 1979],
	// Members until they broke up or joined with another: Yugoslavia, then Serbia and Montenegro; South Yemen.
	['YU', 1970, 2005],
	['YD', 1970, 1989]
];
