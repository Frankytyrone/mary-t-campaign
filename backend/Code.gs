/**
 * Mary T campaign: one Google Sheet that collects
 *   - canvass sessions and contact requests (from the Canvass app)
 *   - box tallies and transfer samples (from the Tally app)
 * and lets Mary T's password-protected Campaign Room read them back.
 *
 * Setup: see SETUP.md in this folder. In short:
 *   1. New Google Sheet (owned by the campaign) > Extensions > Apps Script > paste this file.
 *   2. Project Settings > Script properties: add
 *        WRITE_TOKEN = a short random word you put in the canvasser/tally links
 *        READ_KEY    = a long random phrase only Mary T's Campaign Room knows
 *   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 */
const TABS = {
  session:  'Canvass sessions',
  callback: 'Contact requests',
  tally:    'Box tallies',
  transfer: 'Transfer samples',
  log:      'Office log'
};
const KEYCOL = { session: 'session_id', tally: 'entry_id', transfer: 'entry_id', log: 'entry_id' };

const DEFAULTS = {WRITE_TOKEN:'', READ_KEY:''}; // or set Script properties instead (safer if you share this script)
function prop_(k){ return PropertiesService.getScriptProperties().getProperty(k) || DEFAULTS[k] || ''; }
function out_(obj){ return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

function doPost(e){
  const tok = prop_('WRITE_TOKEN');
  if (tok && (e.parameter.t || '') !== tok) return out_({ok:false, error:'bad token'});
  let d; try { d = JSON.parse(e.postData.contents); } catch(err){ return out_({ok:false, error:'bad json'}); }
  const rows = Array.isArray(d.rows) ? d.rows : (d.row ? [d.row] : []);
  const name = TABS[d.type]; if (!name || !rows.length) return out_({ok:false, error:'nothing to save'});
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(name) || ss.insertSheet(name);
    let head = sh.getLastRow() ? sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0] : [];
    const keys = [...new Set(rows.flatMap(r => Object.keys(r)))];
    const extra = keys.filter(k => head.indexOf(k) < 0);
    if (extra.length){ head = head.concat(extra); sh.getRange(1,1,1,head.length).setValues([head]); }
    const kc = KEYCOL[d.type]; let seen = {};
    if (kc && sh.getLastRow() > 1){ const ci = head.indexOf(kc);
      if (ci >= 0) sh.getRange(2, ci+1, sh.getLastRow()-1, 1).getValues().forEach(v => seen[v[0]] = 1); }
    const add = rows.filter(r => !(kc && seen[r[kc]])).map(r => head.map(h => r[h] === undefined ? '' : r[h]));
    if (add.length) sh.getRange(sh.getLastRow()+1, 1, add.length, head.length).setValues(add);
    return out_({ok:true, saved:add.length, duplicates:rows.length-add.length});
  } finally { lock.releaseLock(); }
}

function read_(name){
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getRange(1,1,sh.getLastRow(),sh.getLastColumn()).getValues(); const h = v.shift();
  return v.map(r => { const o = {}; h.forEach((k,i) => o[k] = r[i] instanceof Date ? r[i].toISOString() : r[i]); return o; });
}

function doGet(e){
  const key = prop_('READ_KEY');
  if (!key || (e.parameter.key || '') !== key) return out_({ok:false, error:'not allowed'});
  const what = (e.parameter.what || 'all').split(',');
  const res = {ok:true, at:new Date().toISOString()};
  if (what.includes('all') || what.includes('canvass')) res.sessions = read_(TABS.session);
  if (what.includes('all') || what.includes('callbacks')) res.callbacks = read_(TABS.callback);
  if (what.includes('all') || what.includes('tally')) { res.tallies = read_(TABS.tally); res.transfers = read_(TABS.transfer); }
  if (what.includes('all') || what.includes('log')) res.log = read_(TABS.log);
  return out_(res);
}
