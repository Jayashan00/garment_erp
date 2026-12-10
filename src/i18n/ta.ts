import type en from './en';

const ta: Record<keyof typeof en, string> = {
  app_name: 'கார்மென்ட் ERP',
  // common
  add: 'சேர்', edit: 'திருத்து', delete: 'நீக்கு', save: 'சேமி', cancel: 'ரத்து செய்', confirm: 'உறுதிப்படுத்து', view: 'பார்',
  search: 'தேடு…', select: 'தேர்ந்தெடு…', all: 'அனைத்தும்', date: 'திகதி', qty: 'அளவு', note: 'குறிப்பு', actions: 'செயல்கள்',
  status: 'நிலை', name: 'பெயர்', code: 'குறியீடு', balance: 'மீதி', style: 'ஸ்டைல்', style_no: 'ஸ்டைல் எண்',
  fabric: 'துணி', color: 'நிறம்', colors: 'நிறங்கள்', sizes: 'அளவுகள் (சைஸ்)', unit: 'அலகு', supplier: 'விநியோகஸ்தர்',
  print: 'அச்சிடு', export_csv: 'CSV பதிவிறக்கு', issued: 'வழங்கியது', received: 'பெற்றது', sent: 'அனுப்பியது', from: 'இருந்து', to: 'வரை',
  phone: 'தொலைபேசி', location: 'இடம்', amount: 'தொகை', type: 'வகை', reason: 'காரணம்', hours: 'மணி',
  pcs: 'துண்டுகள்', rolls: 'ரோல்கள்', no_data: 'இன்னும் பதிவுகள் இல்லை', role: 'பதவி', language: 'மொழி', logout: 'வெளியேறு',
  view_only: 'பார்வைக்கு மட்டும்', value: 'மதிப்பு', category: 'பிரிவு', history: 'வரலாறு', in_stock: 'இருப்பில்',
  rejects: 'நிராகரிப்புகள்', pending: 'நிலுவையில்', line: 'லைன்', by: 'செய்தவர்', active: 'செயலில்', inactive: 'செயலற்றது',
  total_cost: 'மொத்த செலவு', details: 'விவரங்கள்', department: 'பிரிவு', username: 'பயனர் பெயர்', password: 'கடவுச்சொல்',
  required_err: 'தேவையான விவரங்களை நிரப்பவும்.', confirm_delete: 'இந்தப் பதிவை நீக்கவா?',

  // navigation
  g_overview: 'மேலோட்டம்', g_inventory: 'களஞ்சியங்கள்', g_production: 'உற்பத்தி', g_sales: 'விநியோகம் மற்றும் செலவு', g_hr: 'ஊழியர் மற்றும் சம்பளம்', g_admin: 'நிர்வாகம்',
  m_dashboard: 'முகப்புப் பலகை', m_fabric: 'துணி களஞ்சியம்', m_accessories: 'துணைப் பொருட்கள்', m_styles: 'ஸ்டைல்கள்', m_cutting: 'வெட்டுதல்',
  m_line: 'உற்பத்தி லைன்', m_finishing: 'ஃபினிஷிங் மற்றும் இஸ்திரி', m_packing: 'பொதியிடல்', m_store: 'தயாரான ஆடை களஞ்சியம்',
  m_delivery: 'விநியோகம்', m_costing: 'செலவுக் கணக்கு', m_employees: 'ஊழியர்கள்', m_attendance: 'வருகை', m_leave: 'விடுப்பு மற்றும் விடுமுறை',
  m_payroll: 'சம்பளம்', m_reports: 'அறிக்கைகள்', m_users: 'பயனர்கள் மற்றும் பதவிகள்', m_settings: 'அமைப்புகள்',

  // roles
  role_owner: 'முதன்மை நிர்வாகி (உரிமையாளர்)', role_store_keeper: 'களஞ்சியப் பொறுப்பாளர்', role_cutting_manager: 'வெட்டுதல் முகாமையாளர்',
  role_production_manager: 'உற்பத்தி முகாமையாளர்', role_line_supervisor: 'லைன் மேற்பார்வையாளர்', role_finishing_officer: 'ஃபினிஷிங் மற்றும் பொதியிடல் அலுவலர்',
  role_delivery_officer: 'விநியோக அலுவலர்', role_hr_officer: 'மனிதவள அலுவலர்', role_accountant: 'கணக்காளர்',

  // stages
  st_cutting: 'வெட்டுதல்', st_line: 'லைன்', st_finishing: 'ஃபினிஷிங்', st_packing: 'பொதியிடல்', st_store: 'களஞ்சியம்', st_delivered: 'விநியோகிக்கப்பட்டது',
  sub_cutting: 'வெட்டுதலுக்கு வழங்கிய துணி, மார்க்கர் மற்றும் அடுக்கு விவரங்கள், வெட்டிய அளவு மற்றும் வீணானது.',
  sub_line: 'வெட்டுதலிலிருந்து பெற்ற துண்டுகள், தினசரி உற்பத்தி மற்றும் லைனில் மீதமுள்ளவை.',
  sub_finishing: 'பொதியிடலுக்கு முன் சரிபார்ப்பு, இஸ்திரி மற்றும் தரக் கட்டுப்பாடு.',
  sub_packing: 'களஞ்சியத்திற்கு அனுப்பக் காத்திருக்கும் பொதியிட்ட துண்டுகள்.',
  sub_store: 'விநியோகத்திற்குத் தயாரான ஆடைகள்.',
  sub_delivery: 'எந்தக் கடைக்கு எவ்வளவு சென்றது, களஞ்சியத்தில் எவ்வளவு மீதமுள்ளது.',

  // login
  login_title: 'துணி ரோலில் இருந்து விநியோகித்த ஆடை வரை, ஒரே இடத்தில்.',
  login_sub: 'ஒவ்வொரு யார் துணியையும் ஒவ்வொரு துண்டையும் வெட்டுதல், லைன், ஃபினிஷிங், பொதியிடல், களஞ்சியம் மற்றும் விநியோகம் வழியாகக் கண்காணிக்கவும்.',
  login_pick: 'அல்லது ஒரு பதவியாக டெமோவைத் திறக்கவும்',
  login_demo_note: 'டெமோ: அனைத்துப் பயனர்களுக்கும் கடவுச்சொல் "demo". தரவு இந்த உலாவியில் மட்டுமே சேமிக்கப்படும்.',
  login_err: 'பயனர் பெயர் அல்லது கடவுச்சொல் தவறு.', sign_in: 'உள்நுழை',

  // dashboard
  d_welcome: 'வணக்கம்', d_fabric_stock: 'களஞ்சியத்தில் உள்ள துணி', d_low_stock: 'குறைந்த / தீர்ந்த இருப்பு', d_wip: 'உற்பத்தியில் உள்ளவை',
  d_fg_store: 'களஞ்சியத்தில் தயாரான ஆடைகள்', d_delivered_month: 'இம்மாதம் விநியோகித்தது', d_present_today: 'இன்று வந்தவர்கள்',
  d_pipeline: 'ஒவ்வொரு கட்டத்திலும் உள்ள துண்டுகள்', d_line_output: 'லைன் உற்பத்தி – கடந்த 7 நாட்கள்', d_alerts: 'இருப்பு எச்சரிக்கைகள்',
  d_no_alerts: 'அனைத்து இருப்பு நிலைகளும் சரியாக உள்ளன.', d_pending_receipts: 'அடுத்த கட்டம் உறுதிப்படுத்தக் காத்திருப்பவை',

  // inventory
  inv_sub_fabric: 'பெற்ற ரோல்கள் மற்றும் அளவு, வெட்டுதலுக்கு வழங்கியது மற்றும் களஞ்சியத்தில் மீதமுள்ளது.',
  inv_sub_acc: 'ஜிப்பர், எலாஸ்டிக், பொத்தான், நூல் மற்றும் பிற பொருட்கள்: பெற்றது, வழங்கியது, மீதமுள்ளது.',
  inv_add_fabric: 'துணி சேர்', inv_add_acc: 'துணைப் பொருள் சேர்', inv_receive: 'பெறு', inv_issue: 'வழங்கு', inv_adjust: 'இருப்பைச் சரிசெய்',
  inv_items: 'பொருட்கள்', inv_low: 'இருப்பு குறைவு', inv_out: 'இருப்பு இல்லை', inv_ok: 'இருப்பில் உள்ளது', inv_value: 'இருப்பு மதிப்பு',
  inv_width: 'அகலம் (அங்குலம்)', inv_cost_per: 'அலகு விலை (ரூ.)', inv_reorder: 'மறு கொள்வனவு நிலை',
  inv_source: 'கொண்டு வந்த இடம்', inv_invoice: 'விலைப்பட்டியல் / GRN எண்', inv_after: 'வழங்கிய பின் மீதி',
  inv_exceeds: 'அளவு இருப்பை விட அதிகம்.', inv_issue_to_style: 'வழங்கும் ஸ்டைல்',
  inv_ledger: 'இருப்பு வரலாறு', inv_in: 'பெற்றது', inv_out_t: 'வழங்கியது', inv_return: 'திரும்பியது', inv_adjust_t: 'சரிசெய்தது',
  inv_total_in: 'மொத்தம் பெற்றது', inv_total_issued: 'மொத்தம் வழங்கியது',
  inv_adj_hint: 'இருப்பைக் குறைக்க கழித்தல் மதிப்பை இடவும் (சேதம், எண்ணிக்கை வேறுபாடு).',
  inv_cut_hint: 'வெட்டுதல் ஆணையைச் சேமிக்கும்போது வெட்டுதலுக்கான துணி தானாக வழங்கப்படும்.',

  // styles
  sty_one_design: 'ஒரு ஸ்டைல் எண் = ஒரு வடிவமைப்பு. அனுமதி உள்ள பதவிகள் மட்டுமே ஸ்டைல் எண்களை உருவாக்கலாம்.',
  sty_add: 'புதிய ஸ்டைல்', sty_edit: 'ஸ்டைலைத் திருத்து', sty_photos: 'புகைப்படங்கள்', sty_add_photo: 'சேர்',
  sty_length: 'நீளம் (அங்.)', sty_width: 'அகலம் (அங்.)', sty_cons: 'ஒரு துண்டுக்கான துணி', sty_bom: 'ஒரு துண்டுக்கான துணைப் பொருட்கள்',
  sty_add_bom: 'துணைப் பொருள் சேர்', sty_dup: 'இந்த ஸ்டைல் எண் ஏற்கனவே உள்ளது.', sty_created_by: 'உருவாக்கியவர்',
  sty_tracker: 'துண்டுகளைக் கண்காணி', sty_fabric_summary: 'இந்த ஸ்டைலுக்கான துணி', sty_fab_issued: 'வழங்கியது', sty_fab_used: 'பயன்படுத்தியது',
  sty_fab_returned: 'திருப்பியது', sty_fab_wastage: 'வீணானது', sty_fab_store: 'களஞ்சியத்தில் மீதி',
  sty_colors_hint: 'காற்புள்ளியால் பிரிக்கவும்', sty_no_perm: 'உங்கள் பதவியால் ஸ்டைல் உருவாக்க முடியாது',

  // cutting
  cut_orders: 'வெட்டுதல் ஆணைகள்', cut_new: 'புதிய வெட்டுதல் ஆணை', cut_send: 'லைனுக்கு அனுப்பு', cut_no: 'வெட்டுதல் எண்',
  cut_rolls_issued: 'வழங்கிய ரோல்கள்', cut_fab_issued: 'வழங்கிய துணி', cut_available: 'களஞ்சியத்தில் உள்ளது',
  cut_marker: 'மார்க்கர் / லே', cut_marker_len: 'மார்க்கர் நீளம்', cut_pcs_marker: 'ஒரு மார்க்கருக்கான துண்டுகள்', cut_plies: 'அடுக்குகள்',
  cut_qty: 'வெட்டிய அளவு', cut_fab_used: 'பயன்படுத்திய துணி', cut_returned: 'களஞ்சியத்திற்குத் திருப்பியது', cut_wastage: 'வீணானது',
  cut_actual_cons: 'ஒரு துண்டுக்கான உண்மையான துணி', cut_std_cons: 'நிலையான', cut_color_break: 'நிறம் வாரியாக வெட்டிய அளவு',
  cut_color_mismatch: 'நிறங்களின் மொத்தம் வெட்டிய அளவுடன் பொருந்தவில்லை', cut_total_cut: 'மொத்தம் வெட்டியது',
  cut_auto_hint: 'வெட்டிய அளவு = ஒரு மார்க்கருக்கான துண்டுகள் × அடுக்குகள். பயன்படுத்திய துணி = மார்க்கர் நீளம் × அடுக்குகள். இரண்டையும் கீழே திருத்தலாம்.',
  cut_over_err: 'பயன்படுத்திய + திருப்பிய துணி, வழங்கிய துணியை விட அதிகம்.',

  // stage board
  sb_in_total: 'மொத்தம் பெற்றது', sb_out_total: 'அடுத்த கட்டத்திற்கு அனுப்பியது', sb_awaiting: 'உறுதிப்படுத்தக் காத்திருக்கிறது',
  sb_incoming: 'வருபவை – எண்ணிக்கையை உறுதிப்படுத்தவும்', sb_no_incoming: 'உறுதிப்படுத்த எதுவும் இல்லை.', sb_confirm: 'பெற்றதை உறுதிப்படுத்து',
  sb_qty_received: 'உண்மையில் பெற்ற அளவு', sb_shortage: 'குறைவு', sb_send_to: '{stage} க்கு அனுப்பு',
  sb_by_style: 'ஸ்டைல் வாரியாக மீதி', sb_log: 'அனுப்பிய பதிவு', sb_daily_output: 'தினசரி உற்பத்தி', sb_reject_add: 'நிராகரிப்புகளைப் பதிவு செய்',
  sb_bal_after: 'பின் மீதி', sb_exceeds: 'அளவு இந்தக் கட்டத்தின் மீதியை விட அதிகம்.', sb_line_no: 'லைன்',
  sb_matched: 'பொருந்தியது', sb_fg_hint: 'விநியோகப் பக்கத்தில் உள்ள விநியோகக் குறிப்புகள் மூலம் களஞ்சியத்திலிருந்து இருப்பு வெளியேறும்.',

  // delivery
  del_new: 'புதிய விநியோகம்', del_notes: 'விநியோகக் குறிப்புகள்', del_no: 'குறிப்பு எண்', del_customers: 'கடைகள் / வாடிக்கையாளர்கள்',
  del_add_customer: 'கடை சேர்', del_vehicle: 'வாகனம்', del_driver: 'சாரதி', del_dispatched: 'அனுப்பப்பட்டது', del_delivered: 'விநியோகிக்கப்பட்டது',
  del_mark: 'விநியோகித்ததாகக் குறி', del_store_bal: 'களஞ்சிய மீதி', del_by_style: 'ஸ்டைல் வாரியாக', del_note_title: 'விநியோகக் குறிப்பு',
  del_total_delivered: 'மொத்தம் விநியோகித்தது', del_in_store: 'இப்போது களஞ்சியத்தில்', del_deliver_to: 'விநியோகிக்கும் இடம்',
  del_issued_by: 'வழங்கியவர்', del_received_by: 'பெற்றவர் (கையொப்பம்)',

  // costing
  cos_note: 'விற்பனை விலை = மொத்த செலவு + இலாப %. அனுமதி உள்ள பதவிகளுக்கு மட்டுமே தெரியும்.',
  cos_fabric: 'துணி', cos_acc: 'துணைப் பொருட்கள்', cos_labour: 'உழைப்புச் செலவு', cos_overhead: 'பொதுச் செலவு', cos_other: 'பிற (பொதியிடல், போக்குவரத்து)',
  cos_profit_pct: 'இலாப %', cos_sell: 'விற்பனை விலை', cos_profit_pc: 'ஒரு துண்டுக்கான இலாபம்', cos_total_profit: 'விநியோகித்ததில் இலாபம்',
  cos_edit: 'செலவைத் திருத்து', cos_actual: 'உண்மை', cos_std: 'நிலையான', cos_delivered_value: 'விநியோகித்த மதிப்பு',

  // employees
  emp_add: 'ஊழியரைச் சேர்', emp_no: 'ஊழியர் எண்', emp_designation: 'பதவி', emp_pay_type: 'சம்பள முறை', emp_daily: 'நாள் சம்பளம்',
  emp_monthly: 'மாத சம்பளம்', emp_rate: 'விகிதம்', emp_join: 'சேர்ந்த திகதி', emp_finger: 'கைரேகை எண்', emp_count: 'செயலில் உள்ள ஊழியர்கள்',

  // attendance
  att_in: 'வருகை', att_out: 'வெளியேறல்', att_worked: 'வேலை செய்தது (மணி)', att_ot: 'OT (மணி)', att_earned: 'சம்பாதித்தது',
  att_present: 'வந்துள்ளார்', att_absent: 'வரவில்லை', att_on_leave: 'விடுப்பில்', att_working: 'இப்போது வேலையில்', att_holiday: 'விடுமுறை',
  att_missing_out: 'வெளியேறல் பதிவில்லை', att_terminal: 'கைரேகை இயந்திரம்', att_scan: 'விரலை வைக்கவும்', att_scanning: 'சரிபார்க்கிறது…',
  att_scan_hint: 'இது டெமோ இயந்திரம். உண்மையான கைரேகை இயந்திரம் பேக்எண்ட் உடன் இணைக்கப்படும்.',
  att_checked_in: 'வருகை பதிவானது', att_checked_out: 'வெளியேறல் பதிவானது', att_already_done: 'இன்று ஏற்கனவே வெளியேறியுள்ளார்',
  att_live_cost: 'சம்பாதித்த சம்பளம்', att_live: 'நேரலை', att_manual: 'கைமுறை', att_fingerprint: 'கைரேகை', att_source: 'மூலம்',
  att_select_emp: 'ஊழியர்',

  // leave
  lv_requests: 'விடுப்பு கோரிக்கைகள்', lv_request: 'புதிய விடுப்பு', lv_annual: 'வருடாந்த', lv_casual: 'சாதாரண', lv_sick: 'சுகயீன', lv_nopay: 'சம்பளமற்ற',
  lv_pending: 'நிலுவையில்', lv_approved: 'அனுமதிக்கப்பட்டது', lv_rejected: 'நிராகரிக்கப்பட்டது', lv_approve: 'அனுமதி', lv_reject: 'நிராகரி',
  lv_holidays: 'விடுமுறை நாட்கள்', lv_add_holiday: 'விடுமுறை சேர்', lv_public: 'அரச', lv_poya: 'போயா', lv_mercantile: 'வர்த்தக', lv_company: 'நிறுவன',

  // payroll
  pay_tab_payroll: 'சம்பளங்கள்', pay_basic: 'அடிப்படைச் சம்பளம்', pay_ot: 'OT கொடுப்பனவு', pay_leave: 'சம்பளத்துடன் விடுப்பு', pay_gross: 'மொத்தச் சம்பளம்',
  pay_epf_emp: 'EPF (ஊழியர்)', pay_epf_co: 'EPF (தொழில்தருநர்)', pay_etf: 'ETF', pay_advances: 'முற்பணங்கள்', pay_net: 'நிகரச் சம்பளம்',
  pay_slip: 'சம்பளச் சீட்டு', pay_add_advance: 'முற்பணம் சேர்', pay_days_worked: 'வேலை செய்த நாட்கள்', pay_ot_hours: 'OT மணி',
  pay_earnings: 'வருமானங்கள்', pay_deductions: 'கழிவுகள்', pay_employer: 'தொழில்தருநர் பங்களிப்பு', pay_total_net: 'மொத்த நிகரச் சம்பளம்',
  pay_live_note: 'இம்மாதம் நேரலையில் உள்ளது: ஒவ்வொரு வருகை மற்றும் வெளியேறலுடனும் தொகைகள் புதுப்பிக்கப்படும்.',

  // reports
  rep_tracker: 'ஸ்டைல் கண்காணிப்பு', rep_fabric: 'துணி பயன்பாடு', rep_stock: 'இருப்பு', rep_wastage_pct: 'வீணானது %',

  // users
  usr_add: 'பயனரைச் சேர்', usr_matrix: 'யார் எதைப் பார்க்கலாம், மாற்றலாம்', usr_can_view: 'பார்க்கலாம்', usr_can_edit: 'சேர்க்கலாம் / மாற்றலாம்',
  usr_demo_note: 'களஞ்சியப் பொறுப்பாளர், வெட்டுதல் முகாமையாளர், உற்பத்தி முகாமையாளர் மற்றும் உரிமையாளர் அனைத்தையும் பார்க்கலாம். மற்ற பதவிகள் தங்கள் பிரிவை மட்டும்.',

  // settings
  set_company: 'நிறுவனத்தின் பெயர்', set_payroll_rules: 'வேலை நேரம் மற்றும் சம்பள விதிகள்', set_work_hours: 'நாளொன்றுக்கான சாதாரண மணி',
  set_break: 'இடைவேளை (நிமிடம்)', set_ot_mult: 'OT விகிதம் (× மணிச் சம்பளம்)', set_epf_emp: 'EPF ஊழியர் %', set_epf_co: 'EPF தொழில்தருநர் %',
  set_etf: 'ETF %', set_saved: 'சேமிக்கப்பட்டது', set_reset: 'டெமோ தரவை மீட்டமை', set_reset_confirm: 'அனைத்தையும் டெமோ தரவுக்கு மீட்டமைக்கவா?',
};

export default ta;
