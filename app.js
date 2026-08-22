const GOOGLE_CLIENT_ID = "Enter_your_google_client_ID_here";
const GOOGLE_API_KEY = "Enter_your_api_key_here";
const GOOGLE_SCOPES = "email profile https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file";
const ATTENDANCE_FILE_NAME = "Sigma_University_Attendance";
const ADMIN_EMAIL = "admin123@gmail.com";

const FACULTY_DIRECTORY = [
  { id: "teacher1", name: "Prof. BP", email: "webtech123@gmail.com" },
  { id: "teacher2", name: "Prof. JC", email: "pythonproff@gmail.com" },
  { id: "teacher3", name: "Prof. CN", email: "oatcfproff@gmail.com" },
  { id: "teacher4", name: "Prof. NO", email: "mathsproff@gmail.com" },
  { id: "teacher5", name: "Prof. RK", email: "faculty5@sigmau.edu" },
  { id: "teacher6", name: "Prof. VR", email: "faculty6@sigmau.edu" },
  { id: "teacher7", name: "Prof. SM", email: "faculty7@sigmau.edu" }
];

const GOOGLE_EMAIL_TO_SCHEDULE_ID = {
  "webtech123@gmail.com": "teacher1",
  "pythonproff@gmail.com": "teacher2",
  "oatcfproff@gmail.com": "teacher3",
  "mathsproff@gmail.com": "teacher4",
  "faculty5@sigmau.edu": "teacher5",
  "faculty6@sigmau.edu": "teacher6",
  "faculty7@sigmau.edu": "teacher7"
};

const rosters = {
    "A": [
        { id: "T2603BCA0001", name: "NAME XYZ" }, { id: "T2603BCA0002", name: "NAME XYZ" },
        { id: "T2603BCA0003", name: "NAME XYZ" }, { id: "T2603BCA0004", name: "NAME XYZ" },
        { id: "T2603BCA0005", name: "NAME XYZ" }, { id: "T2603BCA0006", name: "NAME XYZ" },
        { id: "T2603BCA0007", name: "NAME XYZ" }, { id: "T2603BCA0008", name: "NAME XYZ" },
        { id: "T2603BCA0009", name: "NAME XYZ" }, { id: "T2603BCA0010", name: "NAME XYZ" },
        { id: "T2603BCA0011", name: "NAME XYZ" }, { id: "T2603BCA0012", name: "NAME XYZ" },
        { id: "T2603BCA0013", name: "NAME XYZ" }, { id: "T2603BCA0014", name: "NAME XYZ" },
        { id: "T2603BCA0015", name: "NAME XYZ" }, { id: "T2603BCA0016", name: "NAME XYZ" },
        { id: "T2603BCA0017", name: "NAME XYZ" }, { id: "T2603BCA0018", name: "NAME XYZ" },
        { id: "T2603BCA0019", name: "NAME XYZ" }, { id: "T2603BCA0020", name: "NAME XYZ" },
        { id: "T2603BCA0021", name: "NAME XYZ" }, { id: "T2603BCA0022", name: "NAME XYZ" },
        { id: "T2603BCA0023", name: "NAME XYZ" }, { id: "T2603BCA0024", name: "NAME XYZ" },
        { id: "T2603BCA0025", name: "NAME XYZ" }, { id: "T2603BCA0026", name: "NAME XYZ" },
        { id: "T2603BCA0027", name: "NAME XYZ" }, { id: "T2603BCA0028", name: "NAME XYZ" },
        { id: "T2603BCA0029", name: "NAME XYZ" }, { id: "T2603BCA0030", name: "NAME XYZ" },
        { id: "T2603BCA0031", name: "NAME XYZ" }, { id: "T2603BCA0032", name: "NAME XYZ" },
        { id: "T2603BCA0033", name: "NAME XYZ" }, { id: "T2603BCA0034", name: "NAME XYZ" },
        { id: "T2603BCA0035", name: "NAME XYZ" }, { id: "T2603BCA0036", name: "NAME XYZ" },
        { id: "T2603BCA0037", name: "NAME XYZ" }, { id: "T2603BCA0038", name: "NAME XYZ" },
        { id: "T2603BCA0039", name: "NAME XYZ" }, { id: "T2603BCA0040", name: "NAME XYZ" },
        { id: "T2603BCA0041", name: "NAME XYZ" }, { id: "T2603BCA0042", name: "NAME XYZ" },
        { id: "T2603BCA0043", name: "NAME XYZ" }, { id: "T2603BCA0044", name: "NAME XYZ" },
        { id: "T2603BCA0045", name: "NAME XYZ" }, { id: "T2603BCA0046", name: "NAME XYZ" },
        { id: "T2603BCA0047", name: "NAME XYZ" }, { id: "T2603BCA0048", name: "NAME XYZ" },
        { id: "T2603BCA0049", name: "NAME XYZ" }, { id: "T2603BCA0050", name: "NAME XYZ" },
        { id: "T2603BCA0051", name: "NAME XYZ" }, { id: "T2603BCA0052", name: "NAME XYZ" },
        { id: "T2603BCA0053", name: "NAME XYZ" }, { id: "T2603BCA0054", name: "NAME XYZ" },
        { id: "T2603BCA0055", name: "NAME XYZ" }, { id: "T2603BCA0056", name: "NAME XYZ" },
        { id: "T2603BCA0057", name: "NAME XYZ" }, { id: "T2603BCA0058", name: "NAME XYZ" },
        { id: "T2603BCA0059", name: "NAME XYZ" }, { id: "T2603BCA0060", name: "NAME XYZ" },
        { id: "T2603BCA0061", name: "NAME XYZ" }, { id: "T2603BCA0062", name: "NAME XYZ" },
        { id: "T2603BCA0063", name: "NAME XYZ" }, { id: "T2603BCA0064", name: "NAME XYZ" },
        { id: "T2603BCA0065", name: "NAME XYZ" }, { id: "T2603BCA0066", name: "NAME XYZ" },
        { id: "T2603BCA0067", name: "NAME XYZ" }, { id: "T2603BCA0068", name: "NAME XYZ" },
        { id: "T2603BCA0069", name: "NAME XYZ" }, { id: "T2603BCA0070", name: "NAME XYZ" },
        { id: "T2603BCA0071", name: "NAME XYZ" }, { id: "T2603BCA0072", name: "NAME XYZ" },
        { id: "T2603BCA0073", name: "NAME XYZ" }, { id: "T2603BCA0074", name: "NAME XYZ" },
        { id: "T2603BCA0075", name: "NAME XYZ" }, { id: "T2603BCA0076", name: "NAME XYZ" },
        { id: "T2603BCA0077", name: "NAME XYZ" }, { id: "T2603BCA0078", name: "NAME XYZ" },
        { id: "T2603BCA0079", name: "NAME XYZ" }, { id: "T2603BCA0080", name: "NAME XYZ" },
        { id: "T2603BCA0081", name: "NAME XYZ" }, { id: "T2603BCA0082", name: "NAME XYZ" },
        { id: "T2603BCA0083", name: "NAME XYZ" }, { id: "T2603BCA0084", name: "NAME XYZ" },
        { id: "T2603BCA0085", name: "NAME XYZ" }, { id: "T2603BCA0086", name: "NAME XYZ" },
    ],
    "B": [
        { id: "T2603BCA0087", name: "NAME XYZ" }, { id: "T2603BCA0088", name: "NAME XYZ" },
        { id: "T2603BCA0089", name: "NAME XYZ" }, { id: "T2603BCA0090", name: "NAME XYZ" },
        { id: "T2603BCA0091", name: "NAME XYZ" }, { id: "T2603BCA0092", name: "NAME XYZ" },
        { id: "T2603BCA0093", name: "NAME XYZ" }, { id: "T2603BCA0094", name: "NAME XYZ" },
        { id: "T2603BCA0095", name: "NAME XYZ" }, { id: "T2603BCA0096", name: "NAME XYZ" },
        { id: "T2603BCA0097", name: "NAME XYZ" }, { id: "T2603BCA0098", name: "NAME XYZ" },
        { id: "T2603BCA0099", name: "NAME XYZ" }, { id: "T2603BCA0100", name: "NAME XYZ" },
        { id: "T2603BCA0101", name: "NAME XYZ" }, { id: "T2603BCA0102", name: "NAME XYZ" },
        { id: "T2603BCA0103", name: "NAME XYZ" }, { id: "T2603BCA0104", name: "NAME XYZ" },
        { id: "T2603BCA0105", name: "NAME XYZ" }, { id: "T2603BCA0106", name: "NAME XYZ" },
        { id: "T2603BCA0107", name: "NAME XYZ" }, { id: "T2603BCA0108", name: "NAME XYZ" },
        { id: "T2603BCA0109", name: "NAME XYZ" }, { id: "T2603BCA0110", name: "NAME XYZ" },
        { id: "T2603BCA0111", name: "NAME XYZ" }, { id: "T2603BCA0112", name: "NAME XYZ" },
        { id: "T2603BCA0113", name: "NAME XYZ" }, { id: "T2603BCA0114", name: "NAME XYZ" },
        { id: "T2603BCA0115", name: "NAME XYZ" }, { id: "T2603BCA0116", name: "NAME XYZ" },
        { id: "T2603BCA0117", name: "NAME XYZ" }, { id: "T2603BCA0118", name: "NAME XYZ" },
        { id: "T2603BCA0119", name: "NAME XYZ" }, { id: "T2603BCA0120", name: "NAME XYZ" },
        { id: "T2603BCA0121", name: "NAME XYZ" }, { id: "T2603BCA0122", name: "NAME XYZ" },
        { id: "T2603BCA0123", name: "NAME XYZ" }, { id: "T2603BCA0124", name: "NAME XYZ" },
        { id: "T2603BCA0125", name: "NAME XYZ" }, { id: "T2603BCA0126", name: "NAME XYZ" },
        { id: "T2603BCA0127", name: "NAME XYZ" }, { id: "T2603BCA0128", name: "NAME XYZ" },
        { id: "T2603BCA0129", name: "NAME XYZ" }, { id: "T2603BCA0130", name: "NAME XYZ" },
        { id: "T2603BCA0131", name: "NAME XYZ" }, { id: "T2603BCA0132", name: "NAME XYZ" },
        { id: "T2603BCA0133", name: "NAME XYZ" }, { id: "T2603BCA0134", name: "NAME XYZ" },
        { id: "T2603BCA0135", name: "NAME XYZ" }, { id: "T2603BCA0136", name: "NAME XYZ" },
        { id: "T2603BCA0137", name: "NAME XYZ" }, { id: "T2603BCA0138", name: "NAME XYZ" },
        { id: "T2603BCA0139", name: "NAME XYZ" }, { id: "T2603BCA0140", name: "NAME XYZ" },
        { id: "T2603BCA0141", name: "NAME XYZ" }, { id: "T2603BCA0142", name: "NAME XYZ" },
        { id: "T2603BCA0143", name: "NAME XYZ" }, { id: "T2603BCA0144", name: "NAME XYZ" },
        { id: "T2603BCA0145", name: "NAME XYZ" }, { id: "T2603BCA0146", name: "NAME XYZ" },
        { id: "T2603BCA0147", name: "NAME XYZ" }, { id: "T2603BCA0148", name: "NAME XYZ" },
        { id: "T2603BCA0149", name: "NAME XYZ" }, { id: "T2603BCA0150", name: "NAME XYZ" },
        { id: "T2603BCA0151", name: "NAME XYZ" }, { id: "T2603BCA0152", name: "NAME XYZ" },
        { id: "T2603BCA0153", name: "NAME XYZ" }, { id: "T2603BCA0154", name: "NAME XYZ" },
        { id: "T2603BCA0155", name: "NAME XYZ" }, { id: "T2603BCA0156", name: "NAME XYZ" },
        { id: "T2603BCA0157", name: "NAME XYZ" }, { id: "T2603BCA0158", name: "NAME XYZ" },
        { id: "T2603BCA0159", name: "NAME XYZ" }, { id: "T2603BCA0160", name: "NAME XYZ" },
        { id: "T2603BCA0161", name: "NAME XYZ" }, { id: "T2603BCA0162", name: "NAME XYZ" },
        { id: "T2603BCA0163", name: "NAME XYZ" }, { id: "T2603BCA0164", name: "NAME XYZ" },
        { id: "T2603BCA0165", name: "NAME XYZ" }, { id: "T2603BCA0166", name: "NAME XYZ" },
        { id: "T2603BCA0167", name: "NAME XYZ" }, { id: "T2603BCA0168", name: "NAME XYZ" },
        { id: "T2603BCA0169", name: "NAME XYZ" }, { id: "T2603BCA0170", name: "NAME XYZ" },
        { id: "T2603BCA0171", name: "NAME XYZ" }, { id: "T2603BCA0172", name: "NAME XYZ" },
        { id: "T2603BCA0173", name: "NAME XYZ" }, { id: "T2603BCA0174", name: "NAME XYZ" },
        { id: "T2603BCA0175", name: "NAME XYZ" }, { id: "T2603BCA0176", name: "NAME XYZ" },
    ],
    "C(CS)": [
        { id: "T2603BCY0001", name: "NAME XYZ" }, { id: "T2603BCY0002", name: "NAME XYZ" },
        { id: "T2603BCY0003", name: "NAME XYZ" }, { id: "T2603BCY0004", name: "NAME XYZ" },
        { id: "T2603BCY0005", name: "NAME XYZ" }, { id: "T2603BCY0006", name: "NAME XYZ" },
        { id: "T2603BCY0007", name: "NAME XYZ" }, { id: "T2603BCY0008", name: "NAME XYZ" },
        { id: "T2603BCY0009", name: "NAME XYZ" }, { id: "T2603BCY0010", name: "NAME XYZ" },
        { id: "T2603BCY0011", name: "NAME XYZ" }, { id: "T2603BCY0012", name: "NAME XYZ" },
    ],
    "C(FSD/DS)": [
        { id: "T2603BCI0001", name: "NAME XYZ" }, { id: "T2603BCI0002", name: "NAME XYZ" },
        { id: "T2603BCI0003", name: "NAME XYZ" }, { id: "T2603BCI0004", name: "NAME XYZ" },
        { id: "T2603BCI0005", name: "NAME XYZ" }, { id: "T2603BCI0006", name: "NAME XYZ" },
        { id: "T2603BDS0001", name: "NAME XYZ" }, { id: "T2603BDS0002", name: "NAME XYZ" },
        { id: "T2603BDS0003", name: "NAME XYZ" }, { id: "T2603BDS0004", name: "NAME XYZ" },
        { id: "T2603BDS0005", name: "NAME XYZ" }, { id: "T2603BDS0006", name: "NAME XYZ" },
        { id: "T2603BDS0007", name: "NAME XYZ" }, { id: "T2603BDS0008", name: "NAME XYZ" },
        { id: "T2603BDS0009", name: "NAME XYZ" }, { id: "T2603BDS0010", name: "NAME XYZ" },
    ],
    "C(BSC.IT)": [
        { id: "T2603BSI0001", name: "NAME XYZ" }, { id: "T2603BSI0002", name: "NAME XYZ" },
        { id: "T2603BSI0003", name: "NAME XYZ" }, { id: "T2603BSI0004", name: "NAME XYZ" },
        { id: "T2603BSI0005", name: "NAME XYZ" }, { id: "T2603BSI0006", name: "NAME XYZ" },
        { id: "T2603BSI0007", name: "NAME XYZ" }, { id: "T2603BSI0008", name: "NAME XYZ" },
        { id: "T2603BSI0009", name: "NAME XYZ" }, { id: "T2603BSI0010", name: "NAME XYZ" },
        { id: "T2603BSI0011", name: "NAME XYZ" }, { id: "T2603BSI0012", name: "NAME XYZ" },
        { id: "T2603BSI0013", name: "NAME XYZ" }, { id: "T2603BSI0014", name: "NAME XYZ" },
        { id: "T2603BSI0015", name: "NAME XYZ" }, { id: "T2603BSI0016", name: "NAME XYZ" },
    ],
};



const timetable = {
  0: [], // Sunday
  1: [   // Monday
    { teacherId: "teacher1", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher2", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "C Programming (CP)" },
    { teacherId: "teacher4", section: "A", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 &  4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher5", section: "A", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "IDLF" },
    { teacherId: "teacher3", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher1", section: "B", time: "13:00", displayTime: "01:00 AM", lecture: "Lecture 5", subject: "Web Technology (WT)" },
    { teacherId: "teacher4", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 & 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher6", section: "B", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" },
    { teacherId: "teacher4", section: "C(CS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 & 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher2", section: "C(CS)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(CS)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(FSD & DS)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher4", section: "C(FSD & DS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 & 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher2", section: "C(FSD & DS)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(BSC.IT)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher4", section: "C(BSC.IT)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 & 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher2", section: "C(BSC.IT)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" }
  ],
  2: [   // Tuesday
    { teacherId: "teacher2", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "C Programming (CP)" },
    { teacherId: "teacher4", section: "A", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher3", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher1", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher4", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher5", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher2", section: "B", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "C Programming (CP)" },
    { teacherId: "teacher3", section: "C(CS)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher7", section: "C(CS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 & 4", subject: "CI/CD" },
    { teacherId: "teacher3", section: "C(CS)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher3", section: "C(FSD & DS)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher4", section: "C(FSD & DS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher1", section: "C(FSD & DS)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(FSD & DS)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher3", section: "C(BSC.IT)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher4", section: "C(BSC.IT)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher1", section: "C(BSC.IT)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(BSC.IT)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" }
  ],
  3: [   // Wednesday
    { teacherId: "teacher3", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "A", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" },
    { teacherId: "teacher2", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "C Programming (CP)" },
    { teacherId: "teacher2", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "C Programming (CP)" },
    { teacherId: "teacher3", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher4", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher5", section: "C(CS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "IDLF" },
    { teacherId: "teacher4", section: "C(CS)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher3", section: "C(CS)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "C(CS)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" },
    { teacherId: "teacher1", section: "C(FSD & DS)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher5", section: "C(FSD & DS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "IDLF" },
    { teacherId: "teacher4", section: "C(FSD & DS)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher3", section: "C(FSD & DS)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "C(FSD & DS)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" },
    { teacherId: "teacher1", section: "C(BSC.IT)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Web Technology (WT)" },    
    { teacherId: "teacher5", section: "C(BSC.IT)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "IDLF" },
    { teacherId: "teacher4", section: "C(BSC.IT)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher3", section: "C(BSC.IT)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "C(BSC.IT)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" }
  ],
  4: [   // Thursday
    { teacherId: "teacher1", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" },
    { teacherId: "teacher3", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher4", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher6", section: "B", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" },
    { teacherId: "teacher2", section: "B", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "C Programming (CP)" },
    { teacherId: "teacher2", section: "C(CS)", time: "08:00", displayTime: "08:00 AM", lecture: "Lecture 1 & 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher7", section: "C(CS)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "CI/CD" },
    { teacherId: "teacher3", section: "C(CS)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher2", section: "C(FSD & DS)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher1", section: "C(FSD & DS)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(FSD & DS)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher2", section: "C(BSC.IT)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher1", section: "C(BSC.IT)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(BSC.IT)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" }
  ],
  5: [   // Friday
    { teacherId: "teacher2", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "C Programming (CP)" },
    { teacherId: "teacher5", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher3", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher1", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "B", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher7", section: "C(CS)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "CI/CD" },
    { teacherId: "teacher3", section: "C(CS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 & 4", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher6", section: "C(CS)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" },
    { teacherId: "teacher3", section: "C(FSD & DS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 & 4", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher6", section: "C(FSD & DS)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" },
    { teacherId: "teacher3", section: "C(BSC.IT)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 & 4", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher6", section: "C(BSC.IT)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" }
  ],
  6: [   // Saturday
    { teacherId: "teacher3", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher1", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Web Technology (WT)" },
    { teacherId: "teacher2", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3 & 4", subject: "C Programming (CP)" },
    { teacherId: "teacher3", section: "B", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher7", section: "C(CS)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "CI/CD" },
    { teacherId: "teacher3", section: "C(CS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher5", section: "C(CS)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher2", section: "C(CS)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher1", section: "C(FSD & DS)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(FSD & DS)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher5", section: "C(FSD & DS)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher2", section: "C(FSD & DS)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher1", section: "C(BSC.IT)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1 & 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(BSC.IT)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher5", section: "C(BSC.IT)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher2", section: "C(BSC.IT)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" }
  ]
};

const state = {
  teacher: null,
  selectedDate: toDateInputValue(new Date()),
  selectedLecture: null,
  attendance: [],
  accessToken: null,
  tokenExpiresAt: 0,
  tokenClient: null,
  savedLectures: new Set()
};

let pendingTokenRequest = null;

const screens = {
  login: document.getElementById("login-screen"),
  dashboard: document.getElementById("dashboard-screen"),
  attendance: document.getElementById("attendance-screen"),
  summary: document.getElementById("summary-screen")
};

const $ = (selector) => document.querySelector(selector);

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateInput(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatLongDate(dateValue) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(parseDateInput(dateValue));
}

function formatSheetTitle(dateValue) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(parseDateInput(dateValue)).replace(/\s+/g, "-");
}

function getLectureKey(lecture, dateValue = state.selectedDate) {
  return `${dateValue}|${lecture.teacherId}|${lecture.section}|${lecture.time}|${lecture.subject}|${lecture.lecture}`;
}

function getScheduleForDate(dateValue) {
  if (!state.teacher) return [];
  const dayIndex = parseDateInput(dateValue).getDay();
  return (timetable[dayIndex] || []).filter((lecture) => lecture.teacherId === state.teacher.id);
}

function startOfToday() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
}

function isFutureDateSelected(dateValue) {
  if (!dateValue) return false;
  return parseDateInput(dateValue) > startOfToday();
}

function applyDatePickerLimits() {
  const todayValue = toDateInputValue(new Date());
  const datePickers = [
    document.getElementById("dashboard-date-picker"),
    document.getElementById("attendance-date-picker")
  ].filter(Boolean);

  datePickers.forEach((picker) => {
    picker.setAttribute("max", todayValue);
  });
}

function applyFutureDateLock(dateValue) {
  const isLocked = isFutureDateSelected(dateValue);
  const lockBanner = document.getElementById("attendance-lock-banner");
  const inputs = [...document.querySelectorAll("#student-list input")];
  const selectAllButton = document.getElementById("select-all-button");
  const submitButton = document.getElementById("submit-attendance-button");
  const summaryServerButton = document.getElementById("server-button");

  if (lockBanner) {
    lockBanner.hidden = !isLocked;
  }

  inputs.forEach((input) => {
    input.disabled = isLocked;
  });

  if (selectAllButton) {
    selectAllButton.disabled = isLocked;
  }

  if (submitButton) {
    submitButton.disabled = isLocked;
  }

  if (summaryServerButton) {
    summaryServerButton.disabled = isLocked;
  }

  return isLocked;
}

function showScreen(screenName) {
  Object.entries(screens).forEach(([name, screen]) => {
    if (screen) screen.hidden = name !== screenName;
  });
  window.scrollTo({ top: 0, behavior: "instant" });
}

function setLoginError(message) {
  const node = $("#login-error");
  if (node) node.textContent = message;
}

function updateTeacherIdentity() {
  const name = state.teacher?.name || "Teacher A";
  const avatar = $("#teacher-avatar");
  const teacherName = $("#teacher-name");
  const headingTeacher = $("#heading-teacher");

  if (teacherName) teacherName.textContent = name;
  if (headingTeacher) headingTeacher.textContent = name.split(" ")[0];
  if (avatar) {
    avatar.textContent = name
      .split(" ")
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }
}

function saveSession(profile, tokenResponse) {
  const expiresAt = Date.now() + ((Number(tokenResponse.expires_in) || 3600) * 1000);

  localStorage.setItem("user_email", profile.email);
  localStorage.setItem("user_name", profile.name || profile.email);
  localStorage.setItem("access_token", tokenResponse.access_token);
  localStorage.setItem("token_expires_at", String(expiresAt));
  state.tokenExpiresAt = expiresAt;
}

function setGoogleClientToken(accessToken) {
  if (window.gapi?.client?.setToken) {
    gapi.client.setToken({ access_token: accessToken });
  }
}

function restoreTeacher(email, name) {
  const teacherId = GOOGLE_EMAIL_TO_SCHEDULE_ID[email.toLowerCase()];
  if (!teacherId) return false;

  const teacherMeta = FACULTY_DIRECTORY.find((teacher) => teacher.id === teacherId) || {
    id: teacherId,
    name: name || email,
    email
  };

  state.teacher = {
    ...teacherMeta,
    email,
    name: name || teacherMeta.name
  };
  updateTeacherIdentity();
  renderAdminPanel();
  renderDashboard();
  showScreen("dashboard");
  return true;
}

function restoreSession() {
  const email = localStorage.getItem("user_email");
  const name = localStorage.getItem("user_name");
  const accessToken = localStorage.getItem("access_token");
  const expiresAt = Number(localStorage.getItem("token_expires_at"));

  if (!email || !accessToken) return false;
  state.accessToken = accessToken;
  state.tokenExpiresAt = Number.isFinite(expiresAt) ? expiresAt : 0;
  setGoogleClientToken(accessToken);

  if (!restoreTeacher(email, name)) {
    localStorage.clear();
    state.accessToken = null;
    state.tokenExpiresAt = 0;
    return false;
  }
  return true;
}

function requestFreshAccessToken() {
  if (!state.tokenClient) initializeGoogleAuth();
  if (!state.tokenClient) return Promise.resolve(false);

  return new Promise((resolve) => {
    pendingTokenRequest = resolve;
    state.tokenClient.requestAccessToken({ prompt: "" });
  });
}

function initializeGoogleAuth() {
  if (window.location.protocol === "file:") {
    setLoginError("Google Sign-In requires an HTTP origin. Open this app with VS Code Live Server.");
    return;
  }

  if (!window.google?.accounts?.oauth2) {
    setLoginError("Google Sign-In could not load. Check your internet connection.");
    return;
  }

  if (GOOGLE_CLIENT_ID.includes("YOUR_")) {
    setLoginError("Administrator setup required: set the Google Client ID in app.js.");
    return;
  }

  state.tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: GOOGLE_CLIENT_ID,
    scope: GOOGLE_SCOPES,
    callback: handleGoogleToken,
    error_callback: (error) => {
      const message = error.type === "popup_closed"
        ? "Google sign-in was closed before it finished."
        : "Google blocked the OAuth request. Check your OAuth client and authorized origin.";
      setLoginError(message);
      if (pendingTokenRequest) {
        pendingTokenRequest(false);
        pendingTokenRequest = null;
      }
    }
  });
}

async function handleGoogleToken(tokenResponse) {
  if (tokenResponse.error) {
    setLoginError(`Google authentication failed: ${tokenResponse.error_description || tokenResponse.error}.`);
    if (pendingTokenRequest) {
      pendingTokenRequest(false);
      pendingTokenRequest = null;
    }
    return;
  }

  state.accessToken = tokenResponse.access_token;
  setGoogleClientToken(state.accessToken);

  try {
    const profileResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${state.accessToken}` }
    });

    if (!profileResponse.ok) throw new Error("Profile request failed");

    const profile = await profileResponse.json();
    const teacherId = GOOGLE_EMAIL_TO_SCHEDULE_ID[profile.email.toLowerCase()];

    if (!teacherId) {
      state.accessToken = null;
      setLoginError("Your Google account is not registered as Sigma University faculty.");
      if (pendingTokenRequest) {
        pendingTokenRequest(false);
        pendingTokenRequest = null;
      }
      return;
    }

    const teacherMeta = FACULTY_DIRECTORY.find((teacher) => teacher.id === teacherId) || {
      id: teacherId,
      name: profile.name || profile.email,
      email: profile.email
    };

    state.teacher = {
      ...teacherMeta,
      email: profile.email,
      name: profile.name || teacherMeta.name
    };

    saveSession(state.teacher, tokenResponse);

    updateTeacherIdentity();
    renderAdminPanel();
    renderDashboard();
    setLoginError("");
    showScreen("dashboard");
    if (pendingTokenRequest) {
      pendingTokenRequest(true);
      pendingTokenRequest = null;
    }
  } catch (error) {
    state.accessToken = null;
    setLoginError("We could not load your Google profile. Check the OAuth configuration.");
    if (pendingTokenRequest) {
      pendingTokenRequest(false);
      pendingTokenRequest = null;
    }
  }
}

async function requireGoogleSetup() {
  if (!state.accessToken) {
    alert("Please sign in with Google before saving attendance.");
    showScreen("login");
    return false;
  }

  if (!state.tokenExpiresAt || Date.now() >= state.tokenExpiresAt) {
    const refreshed = await requestFreshAccessToken();
    if (!refreshed) {
      alert("Your Google session has expired. Please sign in again before saving attendance.");
      return false;
    }
  }

  if (GOOGLE_API_KEY.includes("YOUR_")) {
    alert("Administrator setup required: set the Google API key in app.js.");
    return false;
  }

  return true;
}

async function googleApiRequest(url, options = {}) {
  const separator = url.includes("?") ? "&" : "?";
  const response = await fetch(`${url}${separator}key=${encodeURIComponent(GOOGLE_API_KEY)}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${state.accessToken}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    let message = `Google API error ${response.status}`;
    try {
      const payload = await response.json();
      message = payload.error?.message || message;
    } catch (error) {
      // Ignore non-JSON error bodies.
    }
    throw new Error(message);
  }

  return response.status === 204 ? null : response.json();
}

async function findDriveSpreadsheet() {
  const query = `name='${ATTENDANCE_FILE_NAME}' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;
  const files = await googleApiRequest(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&spaces=drive&fields=files(id,name)`);

  if (files.files.length) return files.files[0].id;

  const created = await googleApiRequest("https://www.googleapis.com/drive/v3/files", {
    method: "POST",
    body: JSON.stringify({
      name: ATTENDANCE_FILE_NAME,
      mimeType: "application/vnd.google-apps.spreadsheet"
    })
  });

  return created.id;
}

async function ensureDateTab(spreadsheetId, tabName) {
  const metadata = await googleApiRequest(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}`);
  const existing = metadata.sheets?.find((sheet) => sheet.properties.title === tabName);

  if (existing) return false;

  await googleApiRequest(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`, {
    method: "POST",
    body: JSON.stringify({
      requests: [{
        addSheet: {
          properties: {
            title: tabName,
            gridProperties: { rowCount: 1000, columnCount: 6 }
          }
        }
      }]
    })
  });

  await googleApiRequest(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(`'${tabName}'!A1:F1`)}?valueInputOption=USER_ENTERED`, {
    method: "PUT",
    body: JSON.stringify({
      range: `'${tabName}'!A1:F1`,
      majorDimension: "ROWS",
      values: [["Date", "Time", "Subject / Lecture", "Roll No", "Student Name", "Status"]]
    })
  });
  return true;
}

function collectAttendanceRows() {
  const rows = [...document.querySelectorAll("#student-list .student-row")].map((studentRow) => {
    const checkbox = studentRow.querySelector("input[type=checkbox]");
    const studentName = studentRow.querySelector(".student-info strong")?.textContent.trim() || "";
    const studentRollNo = studentRow.querySelector(".student-info span")?.textContent.trim() || checkbox?.value || "";
    const currentTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    return [
      state.selectedDate,
      currentTime,
      state.selectedLecture.subject,
      studentRollNo,
      studentName,
      checkbox?.checked ? "Present" : "Absent"
    ];
  });

  console.log("Attendance Data Payload:", rows);
  return rows;
}

async function appendAttendanceToDateSheet(spreadsheetId, tabName, rows) {
  const range = `'${tabName}'!A1`;

  try {
    const appendResponse = await googleApiRequest(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`, {
      method: "POST",
      body: JSON.stringify({
        values: rows
      })
    });

    console.log("Google Sheets Append Response:", appendResponse);
    return appendResponse;
  } catch (error) {
    console.error("Google Sheets Append Error:", error);
    throw error;
  }
}

function renderAdminPanel() {
  const panel = $("#admin-panel");
  const select = $("#preview-faculty-select");

  if (!panel || !select) return;

  const isAdmin = state.teacher?.email?.toLowerCase() === ADMIN_EMAIL;

  if (!isAdmin) {
    panel.hidden = true;
    return;
  }

  panel.hidden = false;

  if (!select.dataset.initialized) {
    select.innerHTML = FACULTY_DIRECTORY.map((teacher) => `<option value="${teacher.id}">${teacher.name}</option>`).join("");
    select.dataset.initialized = "true";
  }

  select.value = state.teacher.id;

  const oauthStatus = $("#oauth-status");
  const scopeStatus = $("#scope-status");

  oauthStatus.textContent = state.accessToken ? "Healthy" : "Waiting";
  oauthStatus.style.color = state.accessToken ? "#1d7d55" : "#b45d4a";

  const scopesReady = GOOGLE_SCOPES.includes("https://www.googleapis.com/auth/spreadsheets") && GOOGLE_SCOPES.includes("https://www.googleapis.com/auth/drive.file");
  scopeStatus.textContent = scopesReady ? "Ready" : "Pending";
  scopeStatus.style.color = scopesReady ? "#1d7d55" : "#b45d4a";
}

function renderDashboard() {
  if (!state.teacher) return;

  const selectedDate = state.selectedDate;
  const schedule = getScheduleForDate(selectedDate);

  $("#dashboard-date-picker").value = selectedDate;
  $("#attendance-date-picker").value = selectedDate;
  $("#current-date").textContent = formatLongDate(selectedDate);
  $("#current-time").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  $("#schedule-count").textContent = `${schedule.length} lecture${schedule.length === 1 ? "" : "s"}`;
  $("#schedule-list").innerHTML = "";
  $("#no-schedule").hidden = schedule.length > 0;

  schedule.forEach((lecture) => {
    const key = getLectureKey(lecture, selectedDate);
    const isSaved = state.savedLectures.has(key);
    const row = document.createElement("article");

    row.className = `schedule-item${isSaved ? " attendance-marked" : ""}`;
    row.innerHTML = `
      <div class="schedule-time">${lecture.displayTime}<small>${isSaved ? "Saved" : "Available"}</small></div>
      <div class="schedule-class">
        <strong>${lecture.subject}</strong>
        <span>Section ${lecture.section} &middot; ${lecture.lecture}</span>
        <div class="schedule-meta">${isSaved ? '<span class="attendance-marked-badge">✓ Attendance saved</span>' : ""}</div>
      </div>
      <button class="lecture-button" type="button" data-lecture-key="${key}">${isSaved ? "Edit attendance" : "Take attendance"}</button>
    `;

    row.querySelector("button").addEventListener("click", () => openAttendance(lecture));
    $("#schedule-list").appendChild(row);
  });

  renderAdminPanel();
}

function openAttendance(lecture) {
  state.selectedLecture = lecture;
  const students = rosters[lecture.section] || [];

  $("#attendance-title").textContent = `Section ${lecture.section}`;
  $("#attendance-subtitle").textContent = `${state.teacher.name} | ${lecture.subject} | ${lecture.lecture} | ${lecture.displayTime}`;
  $("#student-count").textContent = `${students.length} students`;
  $("#student-list").innerHTML = students.map((student) => `
    <label class="student-row">
      <input type="checkbox" value="${student.id}" checked>
      <span class="student-info"><strong>${student.name}</strong><span>${student.id}</span></span>
    </label>
  `).join("");
  $("#select-all-button").textContent = "Mark all absent";
  $("#attendance-date-picker").value = state.selectedDate;
  applyDatePickerLimits();
  applyFutureDateLock(state.selectedDate);
  showScreen("attendance");
}

function submitAttendance(event) {
  event.preventDefault();

  if (!state.selectedLecture) return;

  const students = rosters[state.selectedLecture.section] || [];
  const inputs = [...document.querySelectorAll("#student-list input")];

  state.attendance = students.map((student) => ({
    ...student,
    present: inputs.some((input) => input.value === student.id && input.checked)
  }));

  state.savedLectures.add(getLectureKey(state.selectedLecture, state.selectedDate));
  renderSummary();
  showScreen("summary");
}

function renderStudentResults(selector, students) {
  const list = $(selector);
  list.innerHTML = students.length
    ? students.map((student) => `<li>${student.name}<span>${student.id}</span></li>`).join("")
    : "<li class='muted'>None</li>";
}

function renderSummary() {
  const lecture = state.selectedLecture;
  if (!lecture) return;

  const present = state.attendance.filter((student) => student.present);
  const absent = state.attendance.filter((student) => !student.present);
  const percentage = state.attendance.length ? Math.round((present.length / state.attendance.length) * 100) : 0;

  $("#summary-details").textContent = `${state.teacher.name} | Section ${lecture.section} | ${lecture.subject} | ${formatLongDate(state.selectedDate)}`;
  $("#summary-fraction").textContent = `${present.length}/${state.attendance.length}`;
  $("#summary-percent").textContent = `${percentage}%`;
  $("#summary-progress").style.width = `${percentage}%`;
  $("#present-count").textContent = String(present.length);
  $("#absent-count").textContent = String(absent.length);

  renderStudentResults("#present-list", present);
  renderStudentResults("#absent-list", absent);
}

function downloadExcel() {
  if (typeof XLSX === "undefined") {
    alert("The Excel library could not load. Check your internet connection and try again.");
    return;
  }

  const rows = state.attendance.map((student) => ({
    Date: state.selectedDate,
    Section: `Section ${state.selectedLecture.section}`,
    Teacher: state.teacher.name,
    Lecture: state.selectedLecture.subject,
    "Student Roll No": student.id,
    "Student Name": student.name,
    Status: student.present ? "Present" : "Absent"
  }));

  const workbook = XLSX.utils.book_new();
  const sheet = XLSX.utils.json_to_sheet(rows);
  XLSX.utils.book_append_sheet(workbook, sheet, "Attendance");
  XLSX.writeFile(workbook, `attendance-${state.selectedLecture.section}-${state.selectedDate}.xlsx`);
}

async function saveToServer() {
  if (!(await requireGoogleSetup())) return;

  if (isFutureDateSelected(state.selectedDate)) {
    alert("🔒 Attendance Locked: You cannot mark attendance for future dates.");
    applyFutureDateLock(state.selectedDate);
    return;
  }

  if (!state.selectedLecture) {
    alert("No lecture selected.");
    return;
  }

  const rows = collectAttendanceRows();
  if (!rows.length) {
    alert("No attendance data found on screen.");
    return;
  }

  const button = $("#server-button");
  button.disabled = true;
  button.textContent = "Saving...";

  try {
    const spreadsheetId = await findDriveSpreadsheet();
    const sheetName = state.selectedDate;
    await ensureDateTab(spreadsheetId, sheetName);
    const response = await appendAttendanceToDateSheet(spreadsheetId, sheetName, rows);

    if (
      !response?.updates ||
      typeof response.updates !== "object" ||
      response.updates.updatedRows !== rows.length
    ) {
      throw new Error(`Google Sheets did not confirm all attendance rows were written (expected ${rows.length}, received ${response?.updates?.updatedRows || 0}).`);
    }

    state.savedLectures.add(getLectureKey(state.selectedLecture, state.selectedDate));
    alert(`Attendance saved to your Google Sheet: ${ATTENDANCE_FILE_NAME} > ${sheetName}.`);
    showScreen("dashboard");
    renderDashboard();
  } catch (error) {
    console.error("Google Sheets save failed:", error);
    alert(`Could not save attendance to Google Sheets: ${error.message}`);
  } finally {
    button.disabled = false;
    button.innerHTML = "Save to server <span aria-hidden=\"true\">&#8594;</span>";
  }
}

function handleDateSelection(dateValue) {
  state.selectedDate = dateValue || toDateInputValue(new Date());
  state.selectedLecture = null;
  state.attendance = [];
  applyDatePickerLimits();
  applyFutureDateLock(state.selectedDate);
  renderDashboard();
  showScreen("dashboard");
}

document.addEventListener("DOMContentLoaded", () => {
  $("#google-sign-in").addEventListener("click", () => {
    if (!state.tokenClient) initializeGoogleAuth();
    if (state.tokenClient) state.tokenClient.requestAccessToken({ prompt: state.accessToken ? "" : "consent" });
  });

  $("#logout-button").addEventListener("click", () => {
    if (state.accessToken && window.google?.accounts?.oauth2) {
      google.accounts.oauth2.revoke(state.accessToken, () => {});
    }

    localStorage.clear();

    state.teacher = null;
    state.accessToken = null;
    state.tokenExpiresAt = 0;
    state.selectedDate = toDateInputValue(new Date());
    state.selectedLecture = null;
    state.attendance = [];
    state.savedLectures.clear();
    showScreen("login");
  });

  $("#attendance-back").addEventListener("click", () => {
    showScreen("dashboard");
    renderDashboard();
  });

  $("#attendance-form").addEventListener("submit", (event) => {
    if (isFutureDateSelected(state.selectedDate)) {
      event.preventDefault();
      alert("🔒 Attendance Locked: You cannot mark attendance for future dates.");
      applyFutureDateLock(state.selectedDate);
      return;
    }

    submitAttendance(event);
  });

  $("#select-all-button").addEventListener("click", () => {
    const boxes = [...document.querySelectorAll("#student-list input")];
    if (!boxes.length) return;

    if (isFutureDateSelected(state.selectedDate)) {
      applyFutureDateLock(state.selectedDate);
      return;
    }

    const markAbsent = boxes.some((box) => box.checked);
    boxes.forEach((box) => {
      box.checked = !markAbsent;
    });
    $("#select-all-button").textContent = markAbsent ? "Mark all present" : "Mark all absent";
  });

  $("#excel-button").addEventListener("click", downloadExcel);
  $("#server-button").addEventListener("click", saveToServer);

  $("#summary-dashboard-button").addEventListener("click", () => {
    showScreen("dashboard");
    renderDashboard();
  });

  $("#dashboard-date-picker").addEventListener("change", (event) => handleDateSelection(event.target.value));
  $("#attendance-date-picker").addEventListener("change", (event) => handleDateSelection(event.target.value));

  $("#preview-faculty-select").addEventListener("change", (event) => {
    const nextTeacher = FACULTY_DIRECTORY.find((teacher) => teacher.id === event.target.value);
    if (!nextTeacher) return;

    state.teacher = { ...nextTeacher, email: nextTeacher.email, name: nextTeacher.name };
    updateTeacherIdentity();
    renderDashboard();
  });

  Array.from(document.querySelectorAll(".system-link")).forEach((button) => {
    button.addEventListener("click", () => {
      const screen = button.dataset.screen;

      if (screen === "dashboard") {
        showScreen("dashboard");
        renderDashboard();
        return;
      }

      if (screen === "attendance") {
        if (state.selectedLecture) {
          openAttendance(state.selectedLecture);
        } else {
          showScreen("dashboard");
        }
        return;
      }

      if (state.selectedLecture) {
        renderSummary();
        showScreen("summary");
      } else {
        showScreen("dashboard");
      }
    });
  });

  applyDatePickerLimits();
  initializeGoogleAuth();
  if (!restoreSession()) {
    showScreen("login");
  }

  setInterval(() => {
    if (state.teacher) {
      $("#current-time").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
  }, 1000);
});
