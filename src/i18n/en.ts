const en = {
  app_name: 'Garment ERP',
  // common
  nav_home: 'Home',
  nav_workspace: 'Workspace',
  nav_mywork: 'My work',
  nav_viewonly: 'View only',
  home_tasks: 'Waiting for you now',
  home_all_done: 'Nothing is waiting. Your work is up to date.',
  qa_issue_acc: 'Issue accessories',
  job_owner: 'You see and control the whole factory.',
  job_store_keeper: 'You receive and issue fabric and accessories, keep the finished goods store and send deliveries.',
  job_cutting_manager: 'You create styles, cut the fabric and send the cut pieces to the line.',
  job_production_manager: 'You run the line, finishing and packing, and keep the pieces moving.',
  job_line_supervisor: 'You receive cut pieces and record the line output every day.',
  job_finishing_officer: 'You check, iron and pack the garments and send them to the store.',
  job_delivery_officer: 'You send finished garments to the shops.',
  job_hr_officer: 'You look after attendance, leave and salaries.',
  job_accountant: 'You look after costing, prices and salary figures.',
  tk_low_fabric: 'Fabrics low or out of stock – order them',
  tk_low_acc: 'Accessories low or out of stock – order them',
  tk_acc_issue: 'Accessories still to issue to production',
  tk_confirm_in: 'Arrived at {stage} – count and confirm',
  tk_ready_deliver: 'In the store, ready to deliver to shops',
  tk_mark_delivered: 'Deliveries on the way – mark when the shop receives them',
  tk_to_cut: 'Styles not cut yet – make a cut order',
  tk_send_line: 'Cut and waiting – send to the line',
  tk_line_output: 'On the line – enter today\'s finished pieces',
  tk_send_next: 'At {stage} – send to {next} when ready',
  tk_shortage: 'Short between stages – check the report',
  tk_absent: 'Workers not checked in today',
  tk_missing_out: 'Check-out missing – correct the time',
  tk_leave_pending: 'Leave requests waiting for your decision',
  tk_costing_missing: 'Styles without costing – enter the costs',
  m_activity: 'Activity log',
  log_sub: 'Every entry in the system: who did it, when, and what.',
  log_time: 'Date & time',
  log_area: 'Section',
  log_action: 'Action',
  log_add: 'Added',
  log_update: 'Changed',
  log_delete: 'Deleted',
  sty_needed: 'Needed for cut pieces',
  sty_to_issue: 'Still to issue',
  menu: 'Menu',
  help_title: 'How this page works',
  help_show: 'Show help',
  help_hide: 'Hide',
  d_flow: 'Where everything is right now',
  d_quick: 'What do you want to do?',
  qa_receive_fabric: 'Receive fabric',
  qa_line_output: 'Enter line output',
  qa_attendance: 'Mark attendance',
  add: 'Add', edit: 'Edit', delete: 'Delete', save: 'Save', cancel: 'Cancel', confirm: 'Confirm', view: 'View',
  search: 'Search…', select: 'Select…', all: 'All', date: 'Date', qty: 'Quantity', note: 'Note', actions: 'Actions',
  status: 'Status', name: 'Name', code: 'Code', balance: 'Balance', style: 'Style', style_no: 'Style No.',
  fabric: 'Fabric', color: 'Colour', colors: 'Colours', sizes: 'Sizes', unit: 'Unit', supplier: 'Supplier',
  print: 'Print', export_csv: 'Export CSV', issued: 'Issued', received: 'Received', sent: 'Sent', from: 'From', to: 'To',
  phone: 'Phone', location: 'Location', amount: 'Amount', type: 'Type', reason: 'Reason', hours: 'hours',
  pcs: 'pcs', rolls: 'rolls', no_data: 'No records yet', role: 'Role', language: 'Language', logout: 'Log out',
  view_only: 'View only', value: 'Value', category: 'Category', history: 'History', in_stock: 'In stock',
  rejects: 'Rejects', pending: 'Pending', line: 'Line', by: 'By', active: 'Active', inactive: 'Inactive',
  total_cost: 'Total cost', details: 'Details', department: 'Department', username: 'Username', password: 'Password',
  required_err: 'Please fill in the required fields.', confirm_delete: 'Delete this record?',

  // navigation
  g_overview: 'Overview', g_inventory: 'Stores', g_production: 'Production', g_sales: 'Delivery & costing', g_hr: 'HR & payroll', g_admin: 'Admin',
  m_dashboard: 'Dashboard', m_fabric: 'Fabric store', m_accessories: 'Accessories', m_styles: 'Styles', m_cutting: 'Cutting',
  m_line: 'Production line', m_finishing: 'Finishing & ironing', m_packing: 'Packing', m_store: 'Finished goods store',
  m_delivery: 'Delivery', m_costing: 'Costing', m_employees: 'Employees', m_attendance: 'Attendance', m_leave: 'Leave & holidays',
  m_payroll: 'Payroll', m_reports: 'Reports', m_users: 'Users & roles', m_settings: 'Settings',

  // roles
  role_owner: 'Super Admin (Owner)', role_store_keeper: 'Store Keeper', role_cutting_manager: 'Cutting Manager',
  role_production_manager: 'Production Manager', role_line_supervisor: 'Line Supervisor', role_finishing_officer: 'Finishing & Packing Officer',
  role_delivery_officer: 'Delivery Officer', role_hr_officer: 'HR Officer', role_accountant: 'Accountant',

  // stages
  st_cutting: 'Cutting', st_line: 'Line', st_finishing: 'Finishing', st_packing: 'Packing', st_store: 'Store', st_delivered: 'Delivered',
  sub_cutting: 'Fabric issued to cutting, marker and lay details, cut quantity and wastage.',
  sub_line: 'Pieces received from cutting, daily output and the balance still on the line.',
  sub_finishing: 'Checking, ironing and quality control before packing.',
  sub_packing: 'Packed pieces waiting to move to the store.',
  sub_store: 'Finished garments in the store, ready for delivery.',
  sub_delivery: 'What went to which shop, and what is still in the store.',

  // login
  login_title: 'From fabric roll to delivered garment, in one place.',
  login_sub: 'Track every yard of fabric and every piece through cutting, the line, finishing, packing, the store and delivery.',
  login_pick: 'Or open the demo as a role',
  login_demo_note: 'Demo: the password for every user is "demo". Data is saved only in this browser.',
  login_err: 'Wrong username or password.', sign_in: 'Sign in',

  // dashboard
  d_welcome: 'Welcome', d_fabric_stock: 'Fabric in store', d_low_stock: 'Low / out of stock items', d_wip: 'Work in progress',
  d_fg_store: 'Finished goods in store', d_delivered_month: 'Delivered this month', d_present_today: 'Present today',
  d_pipeline: 'Pieces at each stage', d_line_output: 'Line output – last 7 days', d_alerts: 'Stock alerts',
  d_no_alerts: 'All stock levels are fine.', d_pending_receipts: 'Waiting to be confirmed by next stage',

  // inventory
  inv_sub_fabric: 'Rolls and quantity received, issued to cutting and remaining in the store.',
  inv_sub_acc: 'Zippers, elastic, buttons, thread and other items: received, issued and remaining.',
  inv_add_fabric: 'Add fabric', inv_add_acc: 'Add accessory', inv_receive: 'Receive', inv_issue: 'Issue', inv_adjust: 'Adjust stock',
  inv_items: 'Items', inv_low: 'Low stock', inv_out: 'Out of stock', inv_ok: 'In stock', inv_value: 'Stock value',
  inv_width: 'Width (inches)', inv_cost_per: 'Cost per unit (Rs.)', inv_reorder: 'Reorder level',
  inv_source: 'Brought from', inv_invoice: 'Invoice / GRN no.', inv_after: 'Remaining after issue',
  inv_exceeds: 'Quantity is more than the stock available.', inv_issue_to_style: 'Issue for style',
  inv_ledger: 'Stock history', inv_in: 'Received', inv_out_t: 'Issued', inv_return: 'Returned', inv_adjust_t: 'Adjusted',
  inv_total_in: 'Total received', inv_total_issued: 'Total issued',
  inv_adj_hint: 'Use a minus value to reduce stock (damage, count difference).',
  inv_cut_hint: 'Fabric for cutting is issued automatically when a cut order is saved.',

  // styles
  sty_one_design: 'One style number = one design. Only permitted roles can create style numbers.',
  sty_add: 'New style', sty_edit: 'Edit style', sty_photos: 'Photos', sty_add_photo: 'Add',
  sty_length: 'Length (in)', sty_width: 'Width (in)', sty_cons: 'Fabric per piece', sty_bom: 'Accessories per piece',
  sty_add_bom: 'Add accessory', sty_dup: 'This style number already exists.', sty_created_by: 'Created by',
  sty_tracker: 'Track pieces', sty_fabric_summary: 'Fabric for this style', sty_fab_issued: 'Issued', sty_fab_used: 'Used',
  sty_fab_returned: 'Returned', sty_fab_wastage: 'Wastage', sty_fab_store: 'Left in store',
  sty_colors_hint: 'Separate with commas', sty_no_perm: 'Your role cannot create styles',

  // cutting
  cut_orders: 'Cut orders', cut_new: 'New cut order', cut_send: 'Send to line', cut_no: 'Cut no.',
  cut_rolls_issued: 'Rolls issued', cut_fab_issued: 'Fabric issued', cut_available: 'Available in store',
  cut_marker: 'Marker / lay', cut_marker_len: 'Marker length', cut_pcs_marker: 'Pieces per marker', cut_plies: 'plies (layers)',
  cut_qty: 'Cut quantity', cut_fab_used: 'Fabric used', cut_returned: 'Returned to store', cut_wastage: 'Wastage',
  cut_actual_cons: 'Actual fabric per piece', cut_std_cons: 'Std', cut_color_break: 'Cut quantity by colour',
  cut_color_mismatch: 'Colour total does not match the cut quantity', cut_total_cut: 'Total cut',
  cut_auto_hint: 'Cut quantity = pieces per marker × plies. Fabric used = marker length × plies. You can correct both below.',
  cut_over_err: 'Fabric used + returned is more than the fabric issued.',

  // stage board
  sb_in_total: 'Total received', sb_out_total: 'Sent to next stage', sb_awaiting: 'awaiting confirmation',
  sb_incoming: 'Incoming – confirm the count', sb_no_incoming: 'Nothing waiting to be confirmed.', sb_confirm: 'Confirm receipt',
  sb_qty_received: 'Quantity actually received', sb_shortage: 'Shortage', sb_send_to: 'Send to {stage}',
  sb_by_style: 'Balance by style', sb_log: 'Sent log', sb_daily_output: 'Daily output', sb_reject_add: 'Record rejects',
  sb_bal_after: 'Balance after', sb_exceeds: 'Quantity is more than the balance at this stage.', sb_line_no: 'Line',
  sb_matched: 'matched', sb_fg_hint: 'Stock leaves the store through delivery notes on the Delivery page.',

  // delivery
  del_new: 'New delivery', del_notes: 'Delivery notes', del_no: 'Note no.', del_customers: 'Shops / customers',
  del_add_customer: 'Add shop', del_vehicle: 'Vehicle', del_driver: 'Driver', del_dispatched: 'Dispatched', del_delivered: 'Delivered',
  del_mark: 'Mark delivered', del_store_bal: 'Store balance', del_by_style: 'By style', del_note_title: 'Delivery note',
  del_total_delivered: 'Total delivered', del_in_store: 'In store now', del_deliver_to: 'Deliver to',
  del_issued_by: 'Issued by', del_received_by: 'Received by (signature)',

  // costing
  cos_note: 'Selling price = total cost + profit %. Visible only to permitted roles.',
  cos_fabric: 'Fabric', cos_acc: 'Accessories', cos_labour: 'Labour', cos_overhead: 'Overhead', cos_other: 'Other (packing, transport)',
  cos_profit_pct: 'Profit %', cos_sell: 'Selling price', cos_profit_pc: 'Profit per piece', cos_total_profit: 'Profit on delivered',
  cos_edit: 'Edit costing', cos_actual: 'actual', cos_std: 'std', cos_delivered_value: 'Delivered value',

  // employees
  emp_add: 'Add employee', emp_no: 'Emp. no.', emp_designation: 'Designation', emp_pay_type: 'Pay type', emp_daily: 'Daily paid',
  emp_monthly: 'Monthly paid', emp_rate: 'Rate', emp_join: 'Joined', emp_finger: 'Fingerprint ID', emp_count: 'Active employees',

  // attendance
  att_in: 'Check in', att_out: 'Check out', att_worked: 'Worked (h)', att_ot: 'OT (h)', att_earned: 'Earned',
  att_present: 'Present', att_absent: 'Absent', att_on_leave: 'On leave', att_working: 'Working now', att_holiday: 'Holiday',
  att_missing_out: 'No check-out', att_terminal: 'Fingerprint terminal', att_scan: 'Scan finger', att_scanning: 'Scanning…',
  att_scan_hint: 'Demo terminal. The real fingerprint machine will be connected with the backend.',
  att_checked_in: 'checked in at', att_checked_out: 'checked out at', att_already_done: 'already checked out today',
  att_live_cost: 'Wages earned', att_live: 'live', att_manual: 'Manual', att_fingerprint: 'Fingerprint', att_source: 'Source',
  att_select_emp: 'Employee',

  // leave
  lv_requests: 'Leave requests', lv_request: 'New leave', lv_annual: 'Annual', lv_casual: 'Casual', lv_sick: 'Sick', lv_nopay: 'No pay',
  lv_pending: 'Pending', lv_approved: 'Approved', lv_rejected: 'Rejected', lv_approve: 'Approve', lv_reject: 'Reject',
  lv_holidays: 'Holidays', lv_add_holiday: 'Add holiday', lv_public: 'Public', lv_poya: 'Poya', lv_mercantile: 'Mercantile', lv_company: 'Company',

  // payroll
  pay_tab_payroll: 'Salaries', pay_basic: 'Basic pay', pay_ot: 'OT pay', pay_leave: 'Paid leave', pay_gross: 'Gross pay',
  pay_epf_emp: 'EPF (employee)', pay_epf_co: 'EPF (employer)', pay_etf: 'ETF', pay_advances: 'Advances', pay_net: 'Net pay',
  pay_slip: 'Pay slip', pay_add_advance: 'Add advance', pay_days_worked: 'Days worked', pay_ot_hours: 'OT hours',
  pay_earnings: 'Earnings', pay_deductions: 'Deductions', pay_employer: 'Employer contributions', pay_total_net: 'Total net pay',
  pay_live_note: 'This month is live: figures update with every check-in and check-out.',

  // reports
  rep_tracker: 'Style tracker', rep_fabric: 'Fabric consumption', rep_stock: 'Stock', rep_wastage_pct: 'Wastage %',

  // users
  usr_dup: 'This username is already used.',
  usr_add: 'Add user', usr_matrix: 'Who can see and change what', usr_can_view: 'Can view', usr_can_edit: 'Can add / change',
  usr_demo_note: 'The Owner sees everything. Store Keeper, Cutting Manager and Production Manager see all stores, production, delivery and reports, but not HR, payroll or costing. Other roles see only their own area.',

  // settings
  set_company: 'Company name', set_payroll_rules: 'Working hours and payroll rules', set_work_hours: 'Normal hours per day',
  set_break: 'Break (minutes)', set_ot_mult: 'OT rate (× hourly)', set_epf_emp: 'EPF employee %', set_epf_co: 'EPF employer %',
  set_etf: 'ETF %', set_saved: 'Saved', set_reset: 'Reset demo data', set_reset_confirm: 'Reset everything back to the demo data?',
};

export default en;
