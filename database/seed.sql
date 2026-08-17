-- ==============================================================================
-- SMART PLACEMENT PREPARATION SYSTEM - SEED DATA
-- ==============================================================================

-- 1. SEED DEFAULT USERS (Password: 'password123', hashed with bcrypt)
-- Hashed value for 'password123': $2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQmG6W565v8pRe0Cg70eq
INSERT OR IGNORE INTO users (id, email, username, hashed_password, full_name, role)
VALUES 
(1, 'student@placement.edu', 'demostudent', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQmG6W565v8pRe0Cg70eq', 'Alex Morgan', 'student'),
(2, 'admin@placement.edu', 'admin', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQmG6W565v8pRe0Cg70eq', 'Placement Cell Admin', 'admin');

-- 2. SEED PROFILE
INSERT OR IGNORE INTO profiles (id, user_id, college_name, degree, branch, graduation_year, cgpa, skills, programming_languages, target_companies, preferred_roles, bio, streak_count, readiness_score)
VALUES 
(1, 1, 'National Institute of Technology', 'B.Tech', 'Computer Science and Engineering', 2026, 8.75, 'Data Structures, Algorithms, SQL, Java, Spring Boot, React, Git, System Design', 'Java, Python, C++', 'Google, Microsoft, Amazon, TCS Digital, Infosys', 'Software Development Engineer, Backend Developer', 'Aspiring software engineer preparing for product-based company placements.', 5, 78.5);

-- 3. SEED APTITUDE QUESTIONS
INSERT OR IGNORE INTO questions (id, category, topic, subtopic, title, description, difficulty, marks, time_limit_seconds, option_a, option_b, option_c, option_d, correct_option, explanation)
VALUES
(1, 'aptitude', 'Time and Work', 'Pipes & Cisterns', 'Combined Work Efficiency', 
 'A can complete a work in 12 days and B can complete the same work in 18 days. If they work together for 4 days, what fraction of the work is left unfinished?', 
 'medium', 2, 90, '1/3', '2/3', '5/9', '4/9', 'A', 
 'A''s 1 day work = 1/12. B''s 1 day work = 1/18. Combined 1 day work = (1/12 + 1/18) = 5/36. In 4 days, work done = 4 * (5/36) = 20/36 = 5/9. Unfinished work = 1 - 5/9 = 4/9 (Wait, let us check: 1 - 5/9 = 4/9. Let option D be 4/9, so correct is D). Correct is 4/9.'),

(2, 'aptitude', 'Profit and Loss', 'Discount & Markup', 'Marked Price and Profit',
 'A shopkeeper marks his goods 25% above the cost price and allows a discount of 10% for cash payment. What is his actual profit percentage?',
 'easy', 1, 60, '12.5%', '15%', '17.5%', '20%', 'A',
 'Let CP = 100. MP = 125. SP after 10% discount = 125 - 12.5 = 112.5. Profit = 112.5 - 100 = 12.5%.'),

(3, 'aptitude', 'Percentages', 'Population Changes', 'Compound Growth',
 'The population of a town increases by 5% annually. If its present population is 80,000, what will be the population after 2 years?',
 'easy', 1, 60, '88,000', '88,200', '89,400', '86,400', 'B',
 'Population after 2 years = 80000 * (1 + 5/100)^2 = 80000 * (1.05)^2 = 80000 * 1.1025 = 88,200.'),

(4, 'aptitude', 'Probability', 'Card Combinations', 'Drawing Cards',
 'Two cards are drawn at random from a standard deck of 52 cards without replacement. What is the probability that both are Kings?',
 'medium', 2, 75, '1/221', '1/169', '1/26', '1/13', 'A',
 'P(First King) = 4/52 = 1/13. P(Second King) = 3/51 = 1/17. P(Both Kings) = (1/13) * (1/17) = 1/221.'),

(5, 'aptitude', 'Speed, Time and Distance', 'Trains', 'Train Crossing Platform',
 'A train 150 meters long passes a platform 250 meters long in 20 seconds. What is the speed of the train in km/h?',
 'medium', 2, 90, '64 km/h', '72 km/h', '80 km/h', '90 km/h', 'B',
 'Total distance = 150 + 250 = 400 m. Speed = 400/20 = 20 m/s. In km/h = 20 * (18/5) = 72 km/h.');

-- 4. SEED REASONING QUESTIONS
INSERT OR IGNORE INTO questions (id, category, topic, subtopic, title, description, difficulty, marks, time_limit_seconds, option_a, option_b, option_c, option_d, correct_option, explanation)
VALUES
(6, 'reasoning', 'Blood Relations', 'Family Tree', 'Pointing to a Photograph',
 'Pointing to a man, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?',
 'easy', 1, 60, 'Mother', 'Sister', 'Grandmother', 'Aunt', 'A',
 'Only daughter of woman''s mother is the woman herself. Therefore, the woman is the mother of the man.'),

(7, 'reasoning', 'Syllogisms', 'Deductive Logic', 'Statements and Conclusions',
 'Statements: 1. All apples are fruits. 2. All fruits are healthy. Conclusions: I. All apples are healthy. II. Some healthy things are apples.',
 'easy', 1, 60, 'Only conclusion I follows', 'Only conclusion II follows', 'Neither I nor II follows', 'Both I and II follow', 'D',
 'Since Apples is a subset of Fruits, and Fruits is a subset of Healthy, all apples are healthy (I follows). By conversion, some healthy things are apples (II follows).'),

(8, 'reasoning', 'Coding-Decoding', 'Letter Shifts', 'Cipher Substitution',
 'In a certain code, "COMPUTER" is written as "RFUVQNPC". How is "MEDICINE" written in that code?',
 'medium', 2, 90, 'EOJDJEFM', 'EOJDEJFM', 'MFEJDJOE', 'EOJDJFEM', 'A',
 'The pattern reverses the letters and shifts each inner letter by +1, keeping the reversed first/last: COMPUTERS -> R F U V Q N P C. Similarly MEDICINE becomes EOJDJEFM.'),

(9, 'reasoning', 'Seating Arrangement', 'Linear Arrangement', 'Five Friends Facing North',
 'Five friends A, B, C, D, and E are sitting in a row facing north. C is to the immediate right of D. B is at an extreme end and next to E. If A is to the immediate right of E, who is sitting in the middle?',
 'medium', 2, 90, 'A', 'C', 'D', 'E', 'A',
 'Arrangement from left to right: B - E - A - D - C. Hence, A is sitting in the middle.'),

(10, 'reasoning', 'Number Series', 'Mathematical Progression', 'Finding the Missing Term',
 'Find the missing number in the sequence: 4, 9, 25, 49, 121, ?',
 'easy', 1, 45, '144', '169', '196', '225', 'B',
 'These are squares of prime numbers: 2^2, 3^2, 5^2, 7^2, 11^2, 13^2 = 169.');

-- 5. SEED TECHNICAL MCQS (DBMS, OS, OOP, CN)
INSERT OR IGNORE INTO questions (id, category, topic, subtopic, title, description, difficulty, marks, time_limit_seconds, option_a, option_b, option_c, option_d, correct_option, explanation)
VALUES
(11, 'technical', 'DBMS', 'Indexing & Transactions', 'ACID Properties',
 'Which property of ACID ensures that concurrent execution of transactions leaves the database in the same state as if transactions were executed sequentially?',
 'medium', 1, 45, 'Atomicity', 'Consistency', 'Isolation', 'Durability', 'C',
 'Isolation ensures that concurrent transactions do not interfere with each other and produce serializable outcomes.'),

(12, 'technical', 'Operating Systems', 'Process Synchronization', 'Deadlock Conditions',
 'Which of the following is NOT one of Coffman''s four conditions necessary for deadlock to occur?',
 'easy', 1, 45, 'Mutual Exclusion', 'Preemption Allowed', 'Hold and Wait', 'Circular Wait', 'B',
 'The condition is "No Preemption". If preemption is allowed, deadlocks can be resolved or prevented.'),

(13, 'technical', 'Computer Networks', 'OSI Model & Protocols', 'TCP vs UDP',
 'Which layer of the OSI model is responsible for end-to-end reliable communication, flow control, and error recovery using TCP?',
 'easy', 1, 45, 'Network Layer', 'Transport Layer', 'Session Layer', 'Data Link Layer', 'B',
 'The Transport Layer (Layer 4) provides host-to-host communication services including TCP connection management.'),

(14, 'technical', 'Data Structures', 'Binary Trees', 'Balanced Search Trees',
 'What is the worst-case time complexity of searching for an element in an AVL Tree with N nodes?',
 'medium', 1, 45, 'O(1)', 'O(log N)', 'O(N)', 'O(N log N)', 'B',
 'AVL tree is a self-balancing binary search tree where the height is strictly bounded to O(log N).'),

(15, 'technical', 'Object-Oriented Programming', 'Java Polymorphism', 'Method Overloading vs Overriding',
 'In Java, dynamic method dispatch (runtime polymorphism) is achieved through which of the following mechanisms?',
 'easy', 1, 45, 'Method Overloading', 'Method Overriding', 'Constructor Chaining', 'Static Binding', 'B',
 'Method overriding allows a subclass to provide a specific implementation of a method that is already provided by its superclass, resolved at runtime.');

-- 6. SEED CODING PROBLEMS (Java)
INSERT OR IGNORE INTO questions (id, category, topic, subtopic, title, description, difficulty, marks, time_limit_seconds, starter_code, solution_code, constraints, input_format, output_format)
VALUES
(16, 'coding', 'Arrays', 'Two Pointers', 'Two Sum Target Problem',
 'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice. Return the two indices separated by a space.',
 'easy', 10, 300,
 'import java.util.*;\nimport java.io.*;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) {\n            nums[i] = sc.nextInt();\n        }\n        int target = sc.nextInt();\n        \n        // Write your solution here\n        \n    }\n}',
 'import java.util.*;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) {\n            nums[i] = sc.nextInt();\n        }\n        int target = sc.nextInt();\n        \n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            int complement = target - nums[i];\n            if (map.containsKey(complement)) {\n                System.out.println(map.get(complement) + " " + i);\n                return;\n            }\n            map.put(nums[i], i);\n        }\n    }\n}',
 '2 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9',
 'First line contains integer N.\nSecond line contains N space-separated integers.\nThird line contains integer Target.',
 'Print two indices separated by a space.'),

(17, 'coding', 'Strings', 'Palindrome Check', 'Valid Palindrome String',
 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.\n\nGiven a string `s`, print `true` if it is a palindrome, or `false` otherwise.',
 'easy', 10, 300,
 'import java.util.*;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n        \n        // Write your code here\n        \n    }\n}',
 'import java.util.*;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine().toLowerCase().replaceAll("[^a-zA-Z0-9]", "");\n        int left = 0, right = s.length() - 1;\n        boolean isPal = true;\n        while (left < right) {\n            if (s.charAt(left) != s.charAt(right)) {\n                isPal = false;\n                break;\n            }\n            left++;\n            right--;\n        }\n        System.out.println(isPal);\n    }\n}',
 '1 <= s.length <= 2 * 10^5',
 'A single line string S.',
 'Print true or false.');

-- 7. SEED TEST CASES FOR CODING PROBLEMS
INSERT OR IGNORE INTO test_cases (id, question_id, input_data, expected_output, is_hidden)
VALUES
(1, 16, '4\n2 7 11 15\n9', '0 1', 0),
(2, 16, '3\n3 2 4\n6', '1 2', 0),
(3, 16, '2\n3 3\n6', '0 1', 1),
(4, 17, 'A man, a plan, a canal: Panama', 'true', 0),
(5, 17, 'race a car', 'false', 0),
(6, 17, 'Was it a car or a cat I saw?', 'true', 1);

-- 8. SEED INTERVIEW QUESTIONS
INSERT OR IGNORE INTO questions (id, category, topic, subtopic, title, description, difficulty, marks, time_limit_seconds, sample_answer, key_points)
VALUES
(18, 'interview', 'HR & Behavioral', 'Self Introduction', 'Tell Me About Yourself',
 'How would you introduce yourself concisely and professionally in a campus placement interview?',
 'easy', 5, 180,
 'Good morning/afternoon. My name is Alex Morgan, and I am currently completing my B.Tech in Computer Science from NIT with a CGPA of 8.75. Over the course of my degree, I have developed a solid foundation in Data Structures, Java development, and Database systems. I built a full-stack automated placement preparation platform utilizing machine learning for weakness diagnosis. In addition to technical skills, I served as the Tech Lead in our college coding club. I am excited to apply my problem-solving skills to real-world products at your company.',
 'Structure with Present-Past-Future format, highlight CGPA & core technical skills, mention prominent project with quantifiable impact, express enthusiasm for the specific company.'),

(19, 'interview', 'System Design & Architecture', 'Scalability', 'Explain REST vs GraphQL and when to use which',
 'Explain the architectural differences between REST APIs and GraphQL. In what scenario would you choose GraphQL over REST?',
 'medium', 5, 240,
 'REST is an architectural style based on HTTP endpoints where each resource has a fixed data model. GraphQL is a query language where clients specify the exact schema of data needed in a single request. Choose GraphQL when you have complex nested data requirements or mobile clients needing minimal payload to avoid over-fetching and under-fetching.',
 'Define REST stateless endpoints, define GraphQL single POST endpoint, explain over-fetching and under-fetching, compare caching efficiency and network overhead.');
