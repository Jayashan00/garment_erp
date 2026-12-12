import type en from './en';

const si: Record<keyof typeof en, string> = {
  app_name: 'ගාමන්ට් ERP',
  // common
  nav_home: 'මුල් පිටුව',
  nav_workspace: 'වැඩ අංශය',
  nav_mywork: 'මගේ වැඩ',
  nav_viewonly: 'බැලීමට පමණි',
  home_tasks: 'දැන් ඔබ කළ යුතු දේ',
  home_all_done: 'කිරීමට කිසිවක් නැත. ඔබගේ වැඩ යාවත්කාලීනයි.',
  qa_issue_acc: 'උපාංග නිකුත් කරන්න',
  job_owner: 'ඔබට මුළු කර්මාන්තශාලාවම බලා පාලනය කළ හැක.',
  job_store_keeper: 'ඔබ රෙදි සහ උපාංග ලබාගෙන නිකුත් කරයි, නිමි ඇඳුම් ගබඩාව බලාගනී, බෙදාහැරීම් යවයි.',
  job_cutting_manager: 'ඔබ මෝස්තර සාදා, රෙදි කපා, කැපූ කෑලි ලයින් එකට යවයි.',
  job_production_manager: 'ඔබ ලයින්, ෆිනිෂින් සහ ඇසුරුම් අංශ මෙහෙයවා කෑලි ඉදිරියට යවයි.',
  job_line_supervisor: 'ඔබ කැපූ කෑලි ලබාගෙන දිනපතා ලයින් නිෂ්පාදනය සටහන් කරයි.',
  job_finishing_officer: 'ඔබ ඇඳුම් පරීක්ෂා කර, අයන් කර, ඇසුරුම් කර ගබඩාවට යවයි.',
  job_delivery_officer: 'ඔබ නිමි ඇඳුම් කඩවලට යවයි.',
  job_hr_officer: 'ඔබ පැමිණීම, නිවාඩු සහ වැටුප් බලාගනී.',
  job_accountant: 'ඔබ පිරිවැය, මිල ගණන් සහ වැටුප් ගණනය බලාගනී.',
  tk_low_fabric: 'රෙදි අඩුයි හෝ අවසන් – ඇණවුම් කරන්න',
  tk_low_acc: 'උපාංග අඩුයි හෝ අවසන් – ඇණවුම් කරන්න',
  tk_acc_issue: 'නිෂ්පාදනයට තව නිකුත් කළ යුතු උපාංග',
  tk_confirm_in: '{stage} වෙත පැමිණ ඇත – ගණන් කර තහවුරු කරන්න',
  tk_ready_deliver: 'ගබඩාවේ ඇත, කඩවලට යැවීමට සූදානම්',
  tk_mark_delivered: 'යවා ඇති බෙදාහැරීම් – කඩයට ලැබුණු පසු සලකුණු කරන්න',
  tk_to_cut: 'තවම නොකැපූ මෝස්තර – කැපීම් ඇණවුමක් සාදන්න',
  tk_send_line: 'කපා ඇත – ලයින් එකට යවන්න',
  tk_line_output: 'ලයින් එකේ ඇත – අද නිම කළ කෑලි දමන්න',
  tk_send_next: '{stage} හි ඇත – සූදානම් වූ විට {next} වෙත යවන්න',
  tk_shortage: 'අදියර අතර අඩුවක් – වාර්තාව බලන්න',
  tk_absent: 'අද තවම නොපැමිණි සේවකයින්',
  tk_missing_out: 'පිටවීම සටහන් නැත – වේලාව නිවැරදි කරන්න',
  tk_leave_pending: 'ඔබගේ තීරණය බලාපොරොත්තු වන නිවාඩු ඉල්ලීම්',
  tk_costing_missing: 'පිරිවැය නොදැමූ මෝස්තර – පිරිවැය දමන්න',
  m_activity: 'ක්‍රියාකාරකම් ලේඛනය',
  log_sub: 'පද්ධතියේ සෑම සටහනක්ම: කවුද, කවදාද, කුමක්ද කළේ.',
  log_time: 'දිනය සහ වේලාව',
  log_area: 'අංශය',
  log_action: 'ක්‍රියාව',
  log_add: 'එකතු කළා',
  log_update: 'වෙනස් කළා',
  log_delete: 'මැකුවා',
  sty_needed: 'කැපූ කෑලි සඳහා අවශ්‍ය',
  sty_to_issue: 'තව නිකුත් කළ යුතු',
  menu: 'මෙනුව',
  help_title: 'මෙම පිටුව වැඩ කරන ආකාරය',
  help_show: 'උදව් පෙන්වන්න',
  help_hide: 'සඟවන්න',
  d_flow: 'දැන් සියල්ල ඇති තැන්',
  d_quick: 'ඔබට කුමක් කිරීමට අවශ්‍යද?',
  qa_receive_fabric: 'රෙදි ලබාගන්න',
  qa_line_output: 'ලයින් නිෂ්පාදනය දමන්න',
  qa_attendance: 'පැමිණීම සටහන් කරන්න',
  add: 'එකතු කරන්න', edit: 'සංස්කරණය', delete: 'මකන්න', save: 'සුරකින්න', cancel: 'අවලංගු කරන්න', confirm: 'තහවුරු කරන්න', view: 'බලන්න',
  search: 'සොයන්න…', select: 'තෝරන්න…', all: 'සියල්ල', date: 'දිනය', qty: 'ප්‍රමාණය', note: 'සටහන', actions: 'ක්‍රියා',
  status: 'තත්ත්වය', name: 'නම', code: 'කේතය', balance: 'ශේෂය', style: 'මෝස්තරය', style_no: 'මෝස්තර අංකය',
  fabric: 'රෙදි', color: 'වර්ණය', colors: 'වර්ණ', sizes: 'ප්‍රමාණ (සයිස්)', unit: 'ඒකකය', supplier: 'සැපයුම්කරු',
  print: 'මුද්‍රණය', export_csv: 'CSV බාගන්න', issued: 'නිකුත් කළ', received: 'ලැබුණු', sent: 'යැවූ', from: 'සිට', to: 'දක්වා',
  phone: 'දුරකථනය', location: 'ස්ථානය', amount: 'මුදල', type: 'වර්ගය', reason: 'හේතුව', hours: 'පැය',
  pcs: 'කෑලි', rolls: 'රෝල්', no_data: 'තවම වාර්තා නැත', role: 'භූමිකාව', language: 'භාෂාව', logout: 'ඉවත් වන්න',
  view_only: 'බැලීමට පමණි', value: 'වටිනාකම', category: 'වර්ගීකරණය', history: 'ඉතිහාසය', in_stock: 'තොගයේ ඇත',
  rejects: 'ප්‍රතික්ෂේප', pending: 'බලාපොරොත්තුවෙන්', line: 'ලයින්', by: 'විසින්', active: 'සක්‍රීය', inactive: 'අක්‍රීය',
  total_cost: 'මුළු පිරිවැය', details: 'විස්තර', department: 'අංශය', username: 'පරිශීලක නාමය', password: 'මුරපදය',
  required_err: 'අවශ්‍ය තොරතුරු පුරවන්න.', confirm_delete: 'මෙම වාර්තාව මකන්නද?',

  // navigation
  g_overview: 'දළ විශ්ලේෂණය', g_inventory: 'ගබඩා', g_production: 'නිෂ්පාදනය', g_sales: 'බෙදාහැරීම සහ පිරිවැය', g_hr: 'සේවක හා වැටුප්', g_admin: 'පරිපාලනය',
  m_dashboard: 'ප්‍රධාන පුවරුව', m_fabric: 'රෙදි ගබඩාව', m_accessories: 'උපාංග', m_styles: 'මෝස්තර', m_cutting: 'කැපීම',
  m_line: 'නිෂ්පාදන ලයින්', m_finishing: 'ෆිනිෂින් සහ අයන් කිරීම', m_packing: 'ඇසුරුම් කිරීම', m_store: 'නිමි ඇඳුම් ගබඩාව',
  m_delivery: 'බෙදාහැරීම', m_costing: 'පිරිවැය', m_employees: 'සේවකයින්', m_attendance: 'පැමිණීම', m_leave: 'නිවාඩු',
  m_payroll: 'වැටුප්', m_reports: 'වාර්තා', m_users: 'පරිශීලකයින් සහ භූමිකා', m_settings: 'සැකසුම්',

  // roles
  role_owner: 'සුපිරි පරිපාලක (අයිතිකරු)', role_store_keeper: 'ගබඩා භාරකරු', role_cutting_manager: 'කැපීම් කළමනාකරු',
  role_production_manager: 'නිෂ්පාදන කළමනාකරු', role_line_supervisor: 'ලයින් සුපරීක්ෂක', role_finishing_officer: 'ෆිනිෂින් සහ ඇසුරුම් නිලධාරී',
  role_delivery_officer: 'බෙදාහැරීම් නිලධාරී', role_hr_officer: 'මානව සම්පත් නිලධාරී', role_accountant: 'ගණකාධිකාරී',

  // stages
  st_cutting: 'කැපීම', st_line: 'ලයින්', st_finishing: 'ෆිනිෂින්', st_packing: 'ඇසුරුම්', st_store: 'ගබඩාව', st_delivered: 'බෙදාහැරි',
  sub_cutting: 'කැපීමට නිකුත් කළ රෙදි, මාකර් සහ පොටවල් විස්තර, කැපූ ප්‍රමාණය සහ අපතේ යාම.',
  sub_line: 'කැපීමෙන් ලැබුණු කෑලි, දෛනික නිෂ්පාදනය සහ ලයින් එකේ ඉතිරි ශේෂය.',
  sub_finishing: 'ඇසුරුම් කිරීමට පෙර පරීක්ෂාව, අයන් කිරීම සහ තත්ත්ව පාලනය.',
  sub_packing: 'ගබඩාවට යැවීමට ඇති ඇසුරුම් කළ කෑලි.',
  sub_store: 'බෙදාහැරීමට සූදානම් නිමි ඇඳුම්.',
  sub_delivery: 'කුමන කඩයට කොපමණ යැව්වාද, ගබඩාවේ කොපමණ ඉතිරිද.',

  // login
  login_title: 'රෙදි රෝලයේ සිට බෙදාහැරි ඇඳුම දක්වා, එකම තැනක.',
  login_sub: 'සෑම රෙදි යාරයක්ම සහ සෑම කෑල්ලක්ම කැපීම, ලයින්, ෆිනිෂින්, ඇසුරුම්, ගබඩාව සහ බෙදාහැරීම හරහා නිරීක්ෂණය කරන්න.',
  login_pick: 'නැතහොත් භූමිකාවක් ලෙස ඩෙමෝ එක විවෘත කරන්න',
  login_demo_note: 'ඩෙමෝ: සියලු පරිශීලකයින්ගේ මුරපදය "demo". දත්ත මෙම බ්‍රවුසරයේ පමණක් සුරැකේ.',
  login_err: 'පරිශීලක නාමය හෝ මුරපදය වැරදියි.', sign_in: 'ඇතුල් වන්න',

  // dashboard
  d_welcome: 'ආයුබෝවන්', d_fabric_stock: 'ගබඩාවේ ඇති රෙදි', d_low_stock: 'අඩු / අවසන් වූ තොග', d_wip: 'නිෂ්පාදනය වෙමින් පවතින',
  d_fg_store: 'ගබඩාවේ නිමි ඇඳුම්', d_delivered_month: 'මෙම මාසයේ බෙදාහැරි', d_present_today: 'අද පැමිණි',
  d_pipeline: 'එක් එක් අදියරේ ඇති කෑලි', d_line_output: 'ලයින් නිෂ්පාදනය – පසුගිය දින 7', d_alerts: 'තොග අනතුරු ඇඟවීම්',
  d_no_alerts: 'සියලු තොග මට්ටම් හොඳයි.', d_pending_receipts: 'ඊළඟ අදියරෙන් තහවුරු කිරීමට ඇති',

  // inventory
  inv_sub_fabric: 'ලැබුණු රෝල් සහ ප්‍රමාණය, කැපීමට නිකුත් කළ සහ ගබඩාවේ ඉතිරි ප්‍රමාණය.',
  inv_sub_acc: 'සිපර්, ඉලාස්ටික්, බොත්තම්, නූල් සහ අනෙකුත් දෑ: ලැබුණු, නිකුත් කළ සහ ඉතිරි.',
  inv_add_fabric: 'රෙදි එකතු කරන්න', inv_add_acc: 'උපාංගයක් එකතු කරන්න', inv_receive: 'ලබාගන්න', inv_issue: 'නිකුත් කරන්න', inv_adjust: 'තොගය නිවැරදි කරන්න',
  inv_items: 'අයිතම', inv_low: 'තොග අඩුයි', inv_out: 'තොග අවසන්', inv_ok: 'තොග ඇත', inv_value: 'තොග වටිනාකම',
  inv_width: 'පළල (අඟල්)', inv_cost_per: 'ඒකකයක මිල (රු.)', inv_reorder: 'නැවත ඇණවුම් මට්ටම',
  inv_source: 'ගෙනා ස්ථානය', inv_invoice: 'ඉන්වොයිස් / GRN අංකය', inv_after: 'නිකුත් කළ පසු ඉතිරිය',
  inv_exceeds: 'ප්‍රමාණය ඇති තොගයට වඩා වැඩියි.', inv_issue_to_style: 'නිකුත් කරන මෝස්තරය',
  inv_ledger: 'තොග ඉතිහාසය', inv_in: 'ලැබුණු', inv_out_t: 'නිකුත් කළ', inv_return: 'ආපසු ලැබුණු', inv_adjust_t: 'නිවැරදි කළ',
  inv_total_in: 'මුළු ලැබීම්', inv_total_issued: 'මුළු නිකුත් කිරීම්',
  inv_adj_hint: 'තොගය අඩු කිරීමට ඍණ අගයක් යොදන්න (හානි, ගණන් වෙනස).',
  inv_cut_hint: 'කැපීම් ඇණවුමක් සුරකින විට කැපීමට රෙදි ස්වයංක්‍රීයව නිකුත් වේ.',

  // styles
  sty_one_design: 'එක් මෝස්තර අංකයක් = එක් නිර්මාණයක්. මෝස්තර අංක සෑදිය හැක්කේ අවසර ඇති භූමිකාවලට පමණි.',
  sty_add: 'නව මෝස්තරයක්', sty_edit: 'මෝස්තරය සංස්කරණය', sty_photos: 'ඡායාරූප', sty_add_photo: 'එකතු',
  sty_length: 'දිග (අඟල්)', sty_width: 'පළල (අඟල්)', sty_cons: 'එක් කෑල්ලකට රෙදි', sty_bom: 'එක් කෑල්ලකට උපාංග',
  sty_add_bom: 'උපාංගයක් එකතු කරන්න', sty_dup: 'මෙම මෝස්තර අංකය දැනටමත් ඇත.', sty_created_by: 'සෑදුවේ',
  sty_tracker: 'කෑලි නිරීක්ෂණය', sty_fabric_summary: 'මෙම මෝස්තරයේ රෙදි', sty_fab_issued: 'නිකුත් කළ', sty_fab_used: 'භාවිත වූ',
  sty_fab_returned: 'ආපසු දුන්', sty_fab_wastage: 'අපතේ ගිය', sty_fab_store: 'ගබඩාවේ ඉතිරි',
  sty_colors_hint: 'කොමා වලින් වෙන් කරන්න', sty_no_perm: 'ඔබගේ භූමිකාවට මෝස්තර සෑදිය නොහැක',

  // cutting
  cut_orders: 'කැපීම් ඇණවුම්', cut_new: 'නව කැපීම් ඇණවුමක්', cut_send: 'ලයින් එකට යවන්න', cut_no: 'කැපීම් අංකය',
  cut_rolls_issued: 'නිකුත් කළ රෝල්', cut_fab_issued: 'නිකුත් කළ රෙදි', cut_available: 'ගබඩාවේ ඇති ප්‍රමාණය',
  cut_marker: 'මාකර් / ලේ', cut_marker_len: 'මාකර් දිග', cut_pcs_marker: 'මාකර් එකකට කෑලි', cut_plies: 'පොටවල්',
  cut_qty: 'කැපූ ප්‍රමාණය', cut_fab_used: 'භාවිත වූ රෙදි', cut_returned: 'ගබඩාවට ආපසු දුන්', cut_wastage: 'අපතේ යාම',
  cut_actual_cons: 'එක් කෑල්ලකට සැබෑ රෙදි', cut_std_cons: 'සම්මත', cut_color_break: 'වර්ණය අනුව කැපූ ප්‍රමාණය',
  cut_color_mismatch: 'වර්ණ එකතුව කැපූ ප්‍රමාණයට සමාන නැත', cut_total_cut: 'මුළු කැපීම්',
  cut_auto_hint: 'කැපූ ප්‍රමාණය = මාකර් එකකට කෑලි × පොටවල්. භාවිත වූ රෙදි = මාකර් දිග × පොටවල්. දෙකම පහතින් නිවැරදි කළ හැක.',
  cut_over_err: 'භාවිත වූ + ආපසු දුන් රෙදි, නිකුත් කළ රෙදි ප්‍රමාණයට වඩා වැඩියි.',

  // stage board
  sb_in_total: 'මුළු ලැබීම්', sb_out_total: 'ඊළඟ අදියරට යැවූ', sb_awaiting: 'තහවුරු කිරීමට ඇත',
  sb_incoming: 'ලැබෙන දෑ – ගණන තහවුරු කරන්න', sb_no_incoming: 'තහවුරු කිරීමට කිසිවක් නැත.', sb_confirm: 'ලැබීම තහවුරු කරන්න',
  sb_qty_received: 'සැබවින්ම ලැබුණු ප්‍රමාණය', sb_shortage: 'අඩුව', sb_send_to: '{stage} වෙත යවන්න',
  sb_by_style: 'මෝස්තරය අනුව ශේෂය', sb_log: 'යැවීම් ලේඛනය', sb_daily_output: 'දෛනික නිෂ්පාදනය', sb_reject_add: 'ප්‍රතික්ෂේප සටහන් කරන්න',
  sb_bal_after: 'පසු ශේෂය', sb_exceeds: 'ප්‍රමාණය මෙම අදියරේ ශේෂයට වඩා වැඩියි.', sb_line_no: 'ලයින්',
  sb_matched: 'ගැලපේ', sb_fg_hint: 'ගබඩාවෙන් තොග පිටවන්නේ බෙදාහැරීම් පිටුවේ බෙදාහැරීම් පත්‍රිකා මගිනි.',

  // delivery
  del_new: 'නව බෙදාහැරීමක්', del_notes: 'බෙදාහැරීම් පත්‍රිකා', del_no: 'පත්‍රිකා අංකය', del_customers: 'කඩ / ගනුදෙනුකරුවන්',
  del_add_customer: 'කඩයක් එකතු කරන්න', del_vehicle: 'වාහනය', del_driver: 'රියදුරු', del_dispatched: 'යවා ඇත', del_delivered: 'බෙදාහැරි',
  del_mark: 'බෙදාහැරි ලෙස සලකුණු කරන්න', del_store_bal: 'ගබඩා ශේෂය', del_by_style: 'මෝස්තරය අනුව', del_note_title: 'බෙදාහැරීම් පත්‍රිකාව',
  del_total_delivered: 'මුළු බෙදාහැරීම්', del_in_store: 'දැන් ගබඩාවේ', del_deliver_to: 'බෙදාහරින ස්ථානය',
  del_issued_by: 'නිකුත් කළේ', del_received_by: 'ලබාගත්තේ (අත්සන)',

  // costing
  cos_note: 'විකුණුම් මිල = මුළු පිරිවැය + ලාභ %. අවසර ඇති භූමිකාවලට පමණක් පෙනේ.',
  cos_fabric: 'රෙදි', cos_acc: 'උපාංග', cos_labour: 'ශ්‍රම පිරිවැය', cos_overhead: 'පොදු වියදම්', cos_other: 'වෙනත් (ඇසුරුම්, ප්‍රවාහන)',
  cos_profit_pct: 'ලාභ %', cos_sell: 'විකුණුම් මිල', cos_profit_pc: 'කෑල්ලක ලාභය', cos_total_profit: 'බෙදාහැරි ප්‍රමාණයේ ලාභය',
  cos_edit: 'පිරිවැය සංස්කරණය', cos_actual: 'සැබෑ', cos_std: 'සම්මත', cos_delivered_value: 'බෙදාහැරි වටිනාකම',

  // employees
  emp_add: 'සේවකයෙකු එකතු කරන්න', emp_no: 'සේවක අංකය', emp_designation: 'තනතුර', emp_pay_type: 'ගෙවීම් ක්‍රමය', emp_daily: 'දෛනික වැටුප්',
  emp_monthly: 'මාසික වැටුප්', emp_rate: 'අනුපාතය', emp_join: 'බැඳුණු දිනය', emp_finger: 'ඇඟිලි සලකුණු අංකය', emp_count: 'සක්‍රීය සේවකයින්',

  // attendance
  att_in: 'පැමිණීම', att_out: 'පිටවීම', att_worked: 'වැඩ කළ (පැය)', att_ot: 'OT (පැය)', att_earned: 'උපයා ඇති',
  att_present: 'පැමිණ ඇත', att_absent: 'නොපැමිණි', att_on_leave: 'නිවාඩු', att_working: 'දැන් වැඩ කරමින්', att_holiday: 'නිවාඩු දිනය',
  att_missing_out: 'පිටවීම සටහන් නැත', att_terminal: 'ඇඟිලි සලකුණු යන්ත්‍රය', att_scan: 'ඇඟිල්ල තබන්න', att_scanning: 'පරීක්ෂා කරමින්…',
  att_scan_hint: 'ඩෙමෝ යන්ත්‍රයකි. සැබෑ ඇඟිලි සලකුණු යන්ත්‍රය බැක්එන්ඩ් එක සමඟ සම්බන්ධ කෙරේ.',
  att_checked_in: 'පැමිණීම සටහන් විය', att_checked_out: 'පිටවීම සටහන් විය', att_already_done: 'අද දැනටමත් පිටවී ඇත',
  att_live_cost: 'උපයා ඇති වැටුප්', att_live: 'සජීවී', att_manual: 'අතින්', att_fingerprint: 'ඇඟිලි සලකුණ', att_source: 'මූලාශ්‍රය',
  att_select_emp: 'සේවකයා',

  // leave
  lv_requests: 'නිවාඩු ඉල්ලීම්', lv_request: 'නව නිවාඩුවක්', lv_annual: 'වාර්ෂික', lv_casual: 'අනියම්', lv_sick: 'අසනීප', lv_nopay: 'වැටුප් රහිත',
  lv_pending: 'බලාපොරොත්තුවෙන්', lv_approved: 'අනුමතයි', lv_rejected: 'ප්‍රතික්ෂේපයි', lv_approve: 'අනුමත කරන්න', lv_reject: 'ප්‍රතික්ෂේප කරන්න',
  lv_holidays: 'නිවාඩු දින', lv_add_holiday: 'නිවාඩු දිනයක් එකතු කරන්න', lv_public: 'රජයේ', lv_poya: 'පෝය', lv_mercantile: 'වෙළඳ', lv_company: 'ආයතනික',

  // payroll
  pay_tab_payroll: 'වැටුප්', pay_basic: 'මූලික වැටුප', pay_ot: 'OT ගෙවීම', pay_leave: 'වැටුප් සහිත නිවාඩු', pay_gross: 'දළ වැටුප',
  pay_epf_emp: 'EPF (සේවක)', pay_epf_co: 'EPF (සේවා යෝජක)', pay_etf: 'ETF', pay_advances: 'අත්තිකාරම්', pay_net: 'ශුද්ධ වැටුප',
  pay_slip: 'වැටුප් පත්‍රිකාව', pay_add_advance: 'අත්තිකාරමක් එකතු කරන්න', pay_days_worked: 'වැඩ කළ දින', pay_ot_hours: 'OT පැය',
  pay_earnings: 'ඉපැයීම්', pay_deductions: 'අඩු කිරීම්', pay_employer: 'සේවා යෝජක දායකත්වය', pay_total_net: 'මුළු ශුද්ධ වැටුප්',
  pay_live_note: 'මෙම මාසය සජීවීයි: සෑම පැමිණීමක් හා පිටවීමක් සමඟම අගයන් යාවත්කාලීන වේ.',

  // reports
  rep_tracker: 'මෝස්තර නිරීක්ෂණය', rep_fabric: 'රෙදි පරිභෝජනය', rep_stock: 'තොග', rep_wastage_pct: 'අපතේ යාම %',

  // users
  usr_dup: 'මෙම පරිශීලක නාමය දැනටමත් භාවිතයේ ඇත.',
  usr_add: 'පරිශීලකයෙකු එකතු කරන්න', usr_matrix: 'කාට කුමක් බැලිය හා වෙනස් කළ හැකිද', usr_can_view: 'බැලිය හැක', usr_can_edit: 'එකතු / වෙනස් කළ හැක',
  usr_demo_note: 'අයිතිකරුට සියල්ල පෙනේ. ගබඩා භාරකරු, කැපීම් කළමනාකරු සහ නිෂ්පාදන කළමනාකරුට ගබඩා, නිෂ්පාදනය, බෙදාහැරීම සහ වාර්තා සියල්ල පෙනේ; සේවක, වැටුප් සහ පිරිවැය නොපෙනේ. අනෙක් භූමිකාවලට තම අංශය පමණි.',

  // settings
  set_company: 'ආයතනයේ නම', set_payroll_rules: 'වැඩ කරන පැය සහ වැටුප් නීති', set_work_hours: 'දිනකට සාමාන්‍ය පැය',
  set_break: 'විවේකය (මිනිත්තු)', set_ot_mult: 'OT අනුපාතය (× පැයක වැටුප)', set_epf_emp: 'EPF සේවක %', set_epf_co: 'EPF සේවා යෝජක %',
  set_etf: 'ETF %', set_saved: 'සුරැකිණි', set_reset: 'ඩෙමෝ දත්ත යළි පිහිටුවන්න', set_reset_confirm: 'සියල්ල ඩෙමෝ දත්ත වෙත යළි පිහිටුවන්නද?',
};

export default si;
