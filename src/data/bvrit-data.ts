export type FrequencyLevel = "high" | "medium" | "low";

export interface UnitInfo {
  unitNumber: number;
  title: string;
  topics: string[];
  pyqFrequency: FrequencyLevel;
  expectedMarks: number;
  sampleNotes: string;
}

export interface PyqItem {
  id: string;
  year: string;
  examType: "End-Sem" | "Mid-I" | "Mid-II";
  marks: number;
  unit: number;
  question: string;
  frequencyTag: string;
}

export interface Subject {
  slug: string;
  code: string;
  name: string;
  semester: number;
  credits: number;
  department: string;
  description: string;
  examPattern: {
    midMarks: number;
    endSemMarks: number;
    partADetails: string;
    partBDetails: string;
  };
  units: UnitInfo[];
  pyqs: PyqItem[];
}

export interface SemesterMeta {
  id: number;
  roman: string;
  title: string;
  subtitle: string;
}

export const SEMESTERS: SemesterMeta[] = [
  { id: 1, roman: "I", title: "Semester I", subtitle: "First Year · Foundations" },
  { id: 2, roman: "II", title: "Semester II", subtitle: "First Year · Core Basics" },
  { id: 3, roman: "III", title: "Semester III", subtitle: "Second Year · Core CS & Math" },
  { id: 4, roman: "IV", title: "Semester IV", subtitle: "Second Year · Systems & Algos" },
  { id: 5, roman: "V", title: "Semester V", subtitle: "Third Year · AI, Web & Networks" },
  { id: 6, roman: "VI", title: "Semester VI", subtitle: "Third Year · Cloud & ML" },
  { id: 7, roman: "VII", title: "Semester VII", subtitle: "Final Year · Electives & Security" },
  { id: 8, roman: "VIII", title: "Semester VIII", subtitle: "Final Year · Major Project" },
];

export const SUBJECTS: Subject[] = [
  {
    slug: "matrices-and-calculus",
    code: "MA101BS",
    name: "Matrices and Calculus",
    semester: 1,
    credits: 4,
    department: "H&S / Common",
    description:
      "Linear algebra, eigenvalues, Cayley-Hamilton theorem, multivariable calculus, and improper integrals.",
    examPattern: {
      midMarks: 40,
      endSemMarks: 60,
      partADetails: "10 short questions × 1M = 10M (2 from each unit)",
      partBDetails: "5 long questions × 10M = 50M (1 internal choice per unit)",
    },
    units: [
      {
        unitNumber: 1,
        title: "Matrices & Linear Systems",
        topics: ["Rank of a matrix", "Echelon & Normal form", "Gauss-Jordan", "Consistency of Ax=B"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Rank of a matrix is the order of the largest non-zero minor. To find rank using Echelon form, apply elementary row operations to reduce to upper triangular form; the number of non-zero rows equals rank(A). For system Ax=B: consistent if rank(A) == rank([A|B]). Unique solution if rank == n (number of unknowns); infinite solutions if rank < n.",
      },
      {
        unitNumber: 2,
        title: "Eigenvalues, Eigenvectors & Quadratic Forms",
        topics: ["Characteristic equation", "Cayley-Hamilton theorem", "Diagonalization", "Quadratic to Canonical form"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Characteristic equation: |A - λI| = 0. Sum of eigenvalues = trace(A), product = det(A). Cayley-Hamilton theorem states every square matrix satisfies its own characteristic equation, useful for computing A^-1 and higher powers A^4. Symmetric matrices have real eigenvalues and orthogonal eigenvectors for distinct eigenvalues.",
      },
      {
        unitNumber: 3,
        title: "Mean Value Theorems & Beta-Gamma",
        topics: ["Rolle's theorem", "Lagrange's MVT", "Cauchy's MVT", "Beta and Gamma functions"],
        pyqFrequency: "medium",
        expectedMarks: 12,
        sampleNotes:
          "Rolle's Theorem: f(x) continuous on [a,b], differentiable on (a,b), f(a)=f(b) => exists c in (a,b) with f'(c)=0. Gamma(n+1) = n*Gamma(n), Gamma(1/2) = sqrt(pi). Relation: Beta(m,n) = Gamma(m)*Gamma(n)/Gamma(m+n).",
      },
      {
        unitNumber: 4,
        title: "Multivariable Calculus",
        topics: ["Partial derivatives", "Jacobian", "Functional dependence", "Maxima & Minima (Lagrange)"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Jacobian J = ∂(u,v)/∂(x,y). Functions u, v are functionally dependent iff J = 0. For maxima/minima of f(x,y): find stationary points fx=0, fy=0; compute r=fxx, s=fxy, t=fyy. If rt-s^2 > 0 and r < 0 => maximum; r > 0 => minimum. Lagrange multipliers: F = f + λg.",
      },
      {
        unitNumber: 5,
        title: "Multiple Integrals",
        topics: ["Double integrals", "Change of order of integration", "Polar coordinates", "Triple integrals & Volume"],
        pyqFrequency: "medium",
        expectedMarks: 12,
        sampleNotes:
          "Double integration over region R: sketch the region carefully before changing order of integration. In polar coordinates: x = r cosθ, y = r sinθ, dx dy = r dr dθ. Volume under z = f(x,y) is ∬ f(x,y) dx dy.",
      },
    ],
    pyqs: [
      {
        id: "mc-1",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 2,
        question: "Verify Cayley-Hamilton theorem for A = [[2,-1,1],[-1,2,-1],[1,-1,2]] and hence find A^-1 and A^4.",
        frequencyTag: "Repeated 5x",
      },
      {
        id: "mc-2",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 1,
        question: "Test for consistency and solve: x + y + z = 6, x - y + 2z = 5, 3x + y + z = 8.",
        frequencyTag: "Repeated 4x",
      },
      {
        id: "mc-3",
        year: "2024",
        examType: "End-Sem",
        marks: 10,
        unit: 4,
        question: "Find the maximum and minimum values of f(x,y) = x^3 + y^3 - 3axy.",
        frequencyTag: "Repeated 3x",
      },
      {
        id: "mc-4",
        year: "2024",
        examType: "Mid-I",
        marks: 5,
        unit: 2,
        question: "Reduce the quadratic form 3x^2 + 5y^2 + 3z^2 - 2yz + 2zx - 2xy to canonical form.",
        frequencyTag: "High Yield",
      },
    ],
  },
  {
    slug: "programming-for-problem-solving",
    code: "CS102ES",
    name: "Programming for Problem Solving (C)",
    semester: 1,
    credits: 3,
    department: "CSE / IT / AI&ML",
    description: "C fundamentals, control flow, arrays, strings, pointers, structures, and file handling.",
    examPattern: {
      midMarks: 40,
      endSemMarks: 60,
      partADetails: "10 short questions × 1M = 10M",
      partBDetails: "5 long questions × 10M = 50M",
    },
    units: [
      {
        unitNumber: 1,
        title: "Introduction & Control Structures",
        topics: ["Flowcharts & Algorithms", "Data types & Operators", "if-else & switch", "Loops (for, while, do-while)"],
        pyqFrequency: "medium",
        expectedMarks: 12,
        sampleNotes:
          "C is a structured procedural language. Operator precedence: () > unary > * / % > + - > relational > logical && || > assignment. switch works only with integral/char constants and requires break to avoid fall-through.",
      },
      {
        unitNumber: 2,
        title: "Arrays & Strings",
        topics: ["1D & 2D Arrays", "Matrix multiplication", "String functions (strlen, strcpy, strcmp)", "Linear & Binary search"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Arrays store homogeneous elements in contiguous memory. Binary search requires a sorted array and runs in O(log n) time. Strings in C are null-terminated ('\\0') char arrays.",
      },
      {
        unitNumber: 3,
        title: "Functions & Recursion",
        topics: ["Call by value vs reference", "Storage classes (auto, static, extern, register)", "Recursion (Factorial, Fibonacci, Tower of Hanoi)"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Call by value copies the argument; call by reference passes the address using pointers so the function can modify the caller's variable. static variables retain their value across function calls.",
      },
      {
        unitNumber: 4,
        title: "Pointers & Dynamic Memory",
        topics: ["Pointer arithmetic", "Pointers to arrays", "malloc, calloc, realloc, free", "Dangling & NULL pointers"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "malloc(size) allocates uninitialized bytes; calloc(n, size) allocates and zero-initializes memory. Always free() dynamically allocated memory and set pointer to NULL to avoid dangling pointers.",
      },
      {
        unitNumber: 5,
        title: "Structures, Unions & Files",
        topics: ["struct vs union", "Self-referential structures", "fopen modes (r, w, a, rb)", "fseek, ftell, fprintf, fscanf"],
        pyqFrequency: "medium",
        expectedMarks: 12,
        sampleNotes:
          "A struct allocates memory equal to sum of members (plus padding); a union shares the largest member's memory across all members. File handling uses FILE *fp = fopen(\"data.txt\", \"r\").",
      },
    ],
    pyqs: [
      {
        id: "pps-1",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 4,
        question: "Explain malloc(), calloc(), realloc(), and free() with a C program to find the sum of n elements dynamically.",
        frequencyTag: "Repeated 4x",
      },
      {
        id: "pps-2",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 3,
        question: "Differentiate call by value and call by reference with swap() example. Explain storage classes in C.",
        frequencyTag: "Repeated 5x",
      },
    ],
  },
  {
    slug: "data-structures",
    code: "CS301PC",
    name: "Data Structures",
    semester: 3,
    credits: 4,
    department: "CSE / IT / AI&ML",
    description: "Linked lists, stacks, queues, trees, AVL/B-trees, graphs, hashing, and sorting algorithms.",
    examPattern: {
      midMarks: 40,
      endSemMarks: 60,
      partADetails: "10 short questions × 1M = 10M",
      partBDetails: "5 long questions × 10M = 50M",
    },
    units: [
      {
        unitNumber: 1,
        title: "Linked Lists",
        topics: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Polynomial representation"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Linked lists allow O(1) insertion/deletion at head without shifting elements, unlike arrays. Doubly linked list nodes store prev, data, next allowing bidirectional traversal.",
      },
      {
        unitNumber: 2,
        title: "Stacks & Queues",
        topics: ["Infix to Postfix conversion", "Postfix evaluation", "Circular Queue", "Priority Queue & Deque"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Stack follows LIFO. Infix to postfix uses operator precedence stack; parentheses force pop until '('. Circular queue resolves false-overflow in linear array queues using (rear + 1) % MAX.",
      },
      {
        unitNumber: 3,
        title: "Trees & Binary Search Trees",
        topics: ["Tree traversals (Inorder, Preorder, Postorder)", "BST insertion & deletion", "AVL Tree rotations (LL, RR, LR, RL)", "Heaps"],
        pyqFrequency: "high",
        expectedMarks: 14,
        sampleNotes:
          "Inorder traversal of a BST yields sorted keys. AVL tree maintains balance factor = height(left) - height(right) in {-1, 0, +1}. Imbalance is fixed using LL, RR, LR, or RL rotations.",
      },
      {
        unitNumber: 4,
        title: "Graphs & Shortest Paths",
        topics: ["BFS & DFS", "Dijkstra's algorithm", "Prim's & Kruskal's MST", "Topological sort"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "BFS uses a Queue (finds shortest path in unweighted graphs); DFS uses a Stack/Recursion. Dijkstra finds single-source shortest paths for non-negative edge weights in O((V+E)log V).",
      },
      {
        unitNumber: 5,
        title: "Sorting & Hashing",
        topics: ["Quick Sort & Merge Sort", "Heap Sort", "Hash functions", "Collision resolution (Chaining, Linear/Quadratic probing)"],
        pyqFrequency: "medium",
        expectedMarks: 10,
        sampleNotes:
          "Merge sort is stable with guaranteed O(n log n) worst-case time and O(n) space. Quick sort is in-place with O(n log n) average and O(n^2) worst case. Open addressing resolves hash collisions inside the table.",
      },
    ],
    pyqs: [
      {
        id: "ds-1",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 3,
        question: "Construct an AVL tree by inserting: 10, 20, 30, 25, 28, 27, 5. Show all rotations clearly.",
        frequencyTag: "Repeated 5x",
      },
      {
        id: "ds-2",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 2,
        question: "Convert the infix expression A + (B * C - (D / E ^ F) * G) * H into postfix using a stack.",
        frequencyTag: "Repeated 4x",
      },
      {
        id: "ds-3",
        year: "2024",
        examType: "End-Sem",
        marks: 10,
        unit: 4,
        question: "Explain Dijkstra's shortest path algorithm and trace it on the given weighted graph.",
        frequencyTag: "Repeated 4x",
      },
    ],
  },
  {
    slug: "operating-systems",
    code: "CS401PC",
    name: "Operating Systems",
    semester: 4,
    credits: 3,
    department: "CSE / IT / AI&ML",
    description: "Process scheduling, synchronization, deadlocks, memory management, virtual memory, and disk scheduling.",
    examPattern: {
      midMarks: 40,
      endSemMarks: 60,
      partADetails: "10 short questions × 1M = 10M",
      partBDetails: "5 long questions × 10M = 50M",
    },
    units: [
      {
        unitNumber: 1,
        title: "OS Overview & Process Management",
        topics: ["System calls", "Process states & PCB", "Threads", "CPU Scheduling (FCFS, SJF, SRTF, RR, Priority)"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "PCB stores process state, PID, program counter, registers, and scheduling info. SJF gives minimum average waiting time; Round Robin uses time quantum q for fair time-sharing.",
      },
      {
        unitNumber: 2,
        title: "Process Synchronization",
        topics: ["Critical section problem", "Semaphores", "Producer-Consumer", "Dining Philosophers & Readers-Writers"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "A critical section solution must satisfy Mutual Exclusion, Progress, and Bounded Waiting. Semaphores use atomic wait(P) and signal(V) operations to synchronize processes.",
      },
      {
        unitNumber: 3,
        title: "Deadlocks",
        topics: ["Coffman's 4 conditions", "Resource Allocation Graph", "Banker's Algorithm", "Deadlock recovery"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Deadlock requires Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait simultaneously. Banker's Algorithm checks if granting a request keeps the system in a safe state.",
      },
      {
        unitNumber: 4,
        title: "Memory Management & Virtual Memory",
        topics: ["Paging & Segmentation", "Page replacement (FIFO, LRU, Optimal)", "Thrashing", "Working set model"],
        pyqFrequency: "high",
        expectedMarks: 14,
        sampleNotes:
          "Paging eliminates external fragmentation. Belady's anomaly occurs in FIFO where more frames can cause more page faults. LRU replaces the page unused for the longest time.",
      },
      {
        unitNumber: 5,
        title: "File Systems & Disk Scheduling",
        topics: ["File allocation methods", "Disk scheduling (FCFS, SSTF, SCAN, C-SCAN)", "RAID levels"],
        pyqFrequency: "medium",
        expectedMarks: 10,
        sampleNotes:
          "SCAN (elevator algorithm) moves the disk arm from one end to the other servicing requests, then reverses. C-SCAN services in one direction only for more uniform wait times.",
      },
    ],
    pyqs: [
      {
        id: "os-1",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 3,
        question: "Explain Banker's algorithm for deadlock avoidance. Given Allocation, Max, and Available matrices, find the safe sequence.",
        frequencyTag: "Repeated 6x",
      },
      {
        id: "os-2",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 4,
        question: "Calculate page faults for reference string 7,0,1,2,0,3,0,4,2,3,0,3,2 with 3 frames using FIFO, LRU, and Optimal.",
        frequencyTag: "Repeated 5x",
      },
    ],
  },
  {
    slug: "machine-learning",
    code: "CS502PC",
    name: "Machine Learning",
    semester: 5,
    credits: 3,
    department: "CSE / AI&ML",
    description: "Supervised & unsupervised learning, decision trees, SVM, neural networks, ensemble methods, and evaluation.",
    examPattern: {
      midMarks: 40,
      endSemMarks: 60,
      partADetails: "10 short questions × 1M = 10M",
      partBDetails: "5 long questions × 10M = 50M",
    },
    units: [
      {
        unitNumber: 1,
        title: "ML Foundations & Linear Models",
        topics: ["Bias-Variance tradeoff", "Linear & Logistic Regression", "Gradient Descent", "Overfitting & Regularization (L1/L2)"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "High bias causes underfitting; high variance causes overfitting. L2 (Ridge) shrinks weights smoothly; L1 (Lasso) induces sparsity. Logistic regression uses sigmoid σ(z) = 1/(1+e^-z) with binary cross-entropy loss.",
      },
      {
        unitNumber: 2,
        title: "Decision Trees & Bayesian Learning",
        topics: ["ID3, Entropy & Information Gain", "Gini Index", "Naive Bayes classifier", "MAP & MLE"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Entropy H(S) = -∑ p_i log2(p_i). Information Gain measures reduction in entropy after splitting on an attribute. Naive Bayes assumes conditional independence of features given the class.",
      },
      {
        unitNumber: 3,
        title: "Support Vector Machines & KNN",
        topics: ["Maximum margin hyperplane", "Kernel trick (RBF, Polynomial)", "Soft margin & C parameter", "k-Nearest Neighbors"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "SVM maximizes the margin 2/||w|| between support vectors. Kernel trick computes inner products in higher-dimensional space without explicit transformation: K(x,y) = exp(-γ||x-y||^2).",
      },
      {
        unitNumber: 4,
        title: "Neural Networks & Ensemble Learning",
        topics: ["Perceptron & MLP", "Backpropagation", "Bagging & Random Forest", "Boosting (AdaBoost, XGBoost)"],
        pyqFrequency: "high",
        expectedMarks: 14,
        sampleNotes:
          "Backpropagation applies the chain rule to propagate output error gradients backward to update weights. Bagging reduces variance by averaging parallel trees; Boosting reduces bias sequentially.",
      },
      {
        unitNumber: 5,
        title: "Clustering & Dimensionality Reduction",
        topics: ["K-Means clustering", "Hierarchical clustering", "PCA (Principal Component Analysis)", "ROC-AUC, Precision, Recall, F1"],
        pyqFrequency: "medium",
        expectedMarks: 10,
        sampleNotes:
          "PCA projects data onto orthogonal eigenvectors of the covariance matrix with largest eigenvalues. F1 = 2·(Precision·Recall)/(Precision+Recall).",
      },
    ],
    pyqs: [
      {
        id: "ml-1",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 2,
        question: "Construct a decision tree using ID3 (Entropy & Information Gain) for the PlayTennis dataset.",
        frequencyTag: "Repeated 5x",
      },
      {
        id: "ml-2",
        year: "2024",
        examType: "End-Sem",
        marks: 10,
        unit: 4,
        question: "Derive the Backpropagation weight update rule for a multi-layer perceptron and explain vanishing gradients.",
        frequencyTag: "Repeated 4x",
      },
    ],
  },
  {
    slug: "computer-networks",
    code: "CS503PC",
    name: "Computer Networks",
    semester: 5,
    credits: 3,
    department: "CSE / IT",
    description: "OSI & TCP/IP models, data link protocols, IP addressing, routing, TCP congestion control, and DNS/HTTP.",
    examPattern: {
      midMarks: 40,
      endSemMarks: 60,
      partADetails: "10 short questions × 1M = 10M",
      partBDetails: "5 long questions × 10M = 50M",
    },
    units: [
      {
        unitNumber: 1,
        title: "Physical & OSI Reference Models",
        topics: ["OSI 7 layers", "TCP/IP 4 layers", "Guided & Unguided media", "Switching (Circuit vs Packet)"],
        pyqFrequency: "medium",
        expectedMarks: 10,
        sampleNotes:
          "OSI layers: Physical, Data Link, Network, Transport, Session, Presentation, Application. Packet switching shares bandwidth dynamically; circuit switching reserves a dedicated path.",
      },
      {
        unitNumber: 2,
        title: "Data Link Layer & MAC",
        topics: ["CRC & Hamming Code", "Stop-and-Wait, Go-Back-N, Selective Repeat", "CSMA/CD & CSMA/CA", "Ethernet"],
        pyqFrequency: "high",
        expectedMarks: 14,
        sampleNotes:
          "CRC uses polynomial division modulo 2 to detect burst errors. Go-Back-N retransmits all frames from the lost frame; Selective Repeat retransmits only the damaged/lost frame.",
      },
      {
        unitNumber: 3,
        title: "Network Layer & Routing",
        topics: ["IPv4 subnetting & CIDR", "Distance Vector vs Link State (OSPF)", "RIP & BGP", "NAT & ARP"],
        pyqFrequency: "high",
        expectedMarks: 14,
        sampleNotes:
          "CIDR uses /prefix notation (e.g. /24 => 255.255.255.0, 254 usable hosts). Distance Vector (Bellman-Ford) suffers from count-to-infinity; Link State (Dijkstra) floods LSPs to build a full topology.",
      },
      {
        unitNumber: 4,
        title: "Transport Layer",
        topics: ["TCP 3-way handshake", "TCP vs UDP", "Flow control (Sliding Window)", "Congestion control (Slow start, AIMD)"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "TCP establishes connection via SYN, SYN-ACK, ACK. Congestion window cwnd doubles exponentially during Slow Start until ssthresh, then grows linearly (Congestion Avoidance).",
      },
      {
        unitNumber: 5,
        title: "Application Layer",
        topics: ["DNS resolution", "HTTP/HTTPS & Persistent connections", "SMTP, POP3, IMAP", "FTP"],
        pyqFrequency: "medium",
        expectedMarks: 10,
        sampleNotes:
          "DNS translates domain names to IP addresses using iterative/recursive queries across Root, TLD, and Authoritative servers. HTTPS wraps HTTP in TLS.",
      },
    ],
    pyqs: [
      {
        id: "cn-1",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 3,
        question: "Compare Distance Vector and Link State routing algorithms with an example. Explain count-to-infinity problem.",
        frequencyTag: "Repeated 4x",
      },
      {
        id: "cn-2",
        year: "2024",
        examType: "End-Sem",
        marks: 10,
        unit: 4,
        question: "Explain TCP 3-way handshake and TCP congestion control (Slow Start, Congestion Avoidance, Fast Retransmit).",
        frequencyTag: "Repeated 5x",
      },
    ],
  },
  {
    slug: "discrete-mathematics",
    code: "CS201PC",
    name: "Discrete Mathematics",
    semester: 2,
    credits: 3,
    department: "CSE / IT",
    description: "Propositional logic, sets, relations, combinatorics, recurrence relations, and graph theory.",
    examPattern: {
      midMarks: 40,
      endSemMarks: 60,
      partADetails: "10 short questions × 1M = 10M",
      partBDetails: "5 long questions × 10M = 50M",
    },
    units: [
      {
        unitNumber: 1,
        title: "Mathematical Logic",
        topics: ["Truth tables & Tautologies", "PDNF & PCNF", "Rules of inference", "Predicate logic & Quantifiers"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "p -> q is logically equivalent to ~p v q. PDNF is a disjunction of minterms; PCNF is a conjunction of maxterms.",
      },
      {
        unitNumber: 2,
        title: "Relations & Algebraic Structures",
        topics: ["Equivalence relations", "Partial ordering & Hasse diagrams", "Groups & Subgroups", "Lagrange's theorem"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "An equivalence relation is reflexive, symmetric, and transitive. A poset is reflexive, antisymmetric, and transitive.",
      },
      {
        unitNumber: 3,
        title: "Combinatorics",
        topics: ["Pigeonhole principle", "Permutations & Combinations", "Inclusion-Exclusion", "Binomial theorem"],
        pyqFrequency: "medium",
        expectedMarks: 12,
        sampleNotes:
          "Pigeonhole principle: if n+1 pigeons are placed in n holes, at least one hole has >= 2 pigeons.",
      },
      {
        unitNumber: 4,
        title: "Recurrence Relations",
        topics: ["Generating functions", "Characteristic roots", "Homogeneous & Non-homogeneous recurrences"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "For a_n + c1 a_{n-1} + c2 a_{n-2} = 0, solve characteristic equation r^2 + c1 r + c2 = 0.",
      },
      {
        unitNumber: 5,
        title: "Graph Theory",
        topics: ["Euler & Hamiltonian graphs", "Planar graphs (Euler's formula)", "Graph coloring", "Spanning trees"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Connected graph has an Euler circuit iff every vertex has even degree. Planar connected graph satisfies v - e + f = 2.",
      },
    ],
    pyqs: [
      {
        id: "dm-1",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 4,
        question: "Solve the recurrence relation a_n - 6a_{n-1} + 9a_{n-2} = 0 with a_0 = 1, a_1 = 6.",
        frequencyTag: "Repeated 4x",
      },
    ],
  },
  {
    slug: "cloud-computing",
    code: "CS601PC",
    name: "Cloud Computing",
    semester: 6,
    credits: 3,
    department: "CSE / IT",
    description: "Virtualization, IaaS/PaaS/SaaS, cloud architecture, containers, serverless, and cloud security.",
    examPattern: {
      midMarks: 40,
      endSemMarks: 60,
      partADetails: "10 short questions × 1M = 10M",
      partBDetails: "5 long questions × 10M = 50M",
    },
    units: [
      {
        unitNumber: 1,
        title: "Cloud Fundamentals & Service Models",
        topics: ["NIST characteristics", "IaaS, PaaS, SaaS", "Public, Private, Hybrid clouds"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Five NIST characteristics: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service.",
      },
      {
        unitNumber: 2,
        title: "Virtualization & Containers",
        topics: ["Type 1 vs Type 2 Hypervisors", "Full vs Para virtualization", "Docker & Kubernetes basics"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Type 1 hypervisors (ESXi, KVM) run directly on bare metal; Type 2 (VirtualBox) run on a host OS. Containers share the host OS kernel for faster startup.",
      },
      {
        unitNumber: 3,
        title: "Cloud Storage & Compute",
        topics: ["Object vs Block vs File storage", "Auto-scaling & Load balancing", "MapReduce"],
        pyqFrequency: "medium",
        expectedMarks: 12,
        sampleNotes:
          "Object storage (S3) stores unstructured data with metadata; Block storage (EBS) attaches to VMs for low-latency databases.",
      },
      {
        unitNumber: 4,
        title: "Serverless & Microservices",
        topics: ["FaaS architecture", "Cold starts", "API Gateways", "Event-driven workflows"],
        pyqFrequency: "medium",
        expectedMarks: 12,
        sampleNotes:
          "Serverless scales to zero and bills per invocation duration, ideal for bursty workloads and webhooks.",
      },
      {
        unitNumber: 5,
        title: "Cloud Security & Governance",
        topics: ["Shared responsibility model", "IAM & RBAC", "Encryption at rest & in transit", "Compliance"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "Provider secures 'of' the cloud (physical hardware, hypervisor); customer secures 'in' the cloud (data, IAM, OS patches on IaaS).",
      },
    ],
    pyqs: [
      {
        id: "cc-1",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 2,
        question: "Compare Type 1 and Type 2 hypervisors, and contrast virtual machines with Docker containers.",
        frequencyTag: "Repeated 4x",
      },
    ],
  },
  {
    slug: "cyber-security",
    code: "CS701PE",
    name: "Network & Cyber Security",
    semester: 7,
    credits: 3,
    department: "CSE / Cyber Security",
    description: "Symmetric/asymmetric cryptography, AES, RSA, digital signatures, TLS, and web security.",
    examPattern: {
      midMarks: 40,
      endSemMarks: 60,
      partADetails: "10 short questions × 1M = 10M",
      partBDetails: "5 long questions × 10M = 50M",
    },
    units: [
      {
        unitNumber: 1,
        title: "Classical & Symmetric Ciphers",
        topics: ["CIA Triad", "AES & DES", "Block cipher modes (ECB, CBC, GCM)"],
        pyqFrequency: "high",
        expectedMarks: 12,
        sampleNotes:
          "AES operates on 128-bit blocks with 128/192/256-bit keys. Avoid ECB mode because identical plaintext blocks produce identical ciphertext blocks.",
      },
      {
        unitNumber: 2,
        title: "Public Key Cryptography",
        topics: ["RSA algorithm", "Diffie-Hellman key exchange", "ECC"],
        pyqFrequency: "high",
        expectedMarks: 14,
        sampleNotes:
          "RSA: pick primes p, q; n=pq; φ(n)=(p-1)(q-1); choose e coprime to φ(n); d = e^-1 mod φ(n). Encrypt c = m^e mod n; decrypt m = c^d mod n.",
      },
      {
        unitNumber: 3,
        title: "Hashing & Digital Signatures",
        topics: ["SHA-256", "HMAC", "Digital signatures & PKI/X.509"],
        pyqFrequency: "medium",
        expectedMarks: 12,
        sampleNotes:
          "Digital signatures provide authentication, integrity, and non-repudiation by signing the message hash with the sender's private key.",
      },
      {
        unitNumber: 4,
        title: "Transport & Network Security",
        topics: ["TLS 1.3", "IPSec", "Firewalls & IDS/IPS"],
        pyqFrequency: "medium",
        expectedMarks: 12,
        sampleNotes:
          "TLS 1.3 reduces handshake to 1-RTT and removes insecure legacy ciphers.",
      },
      {
        unitNumber: 5,
        title: "Web & Application Security",
        topics: ["OWASP Top 10", "SQL Injection", "XSS & CSRF"],
        pyqFrequency: "high",
        expectedMarks: 10,
        sampleNotes:
          "Prevent SQLi with parameterized queries; prevent XSS with output encoding and CSP; prevent CSRF with SameSite cookies and anti-CSRF tokens.",
      },
    ],
    pyqs: [
      {
        id: "sec-1",
        year: "2025",
        examType: "End-Sem",
        marks: 10,
        unit: 2,
        question: "Perform RSA encryption and decryption for p=3, q=11, e=7, M=5.",
        frequencyTag: "Repeated 5x",
      },
    ],
  },
  {
    slug: "major-project-capstone",
    code: "CS801PW",
    name: "Major Project & Seminar",
    semester: 8,
    credits: 10,
    department: "All Branches",
    description: "Capstone engineering project, literature survey, IEEE paper drafting, and viva voce.",
    examPattern: {
      midMarks: 50,
      endSemMarks: 50,
      partADetails: "Internal reviews (PRC-1, PRC-2, PRC-3)",
      partBDetails: "External Viva Voce & Live Demo",
    },
    units: [
      {
        unitNumber: 1,
        title: "Problem Formulation & Literature Survey",
        topics: ["Gap analysis", "IEEE/Springer survey", "Problem statement"],
        pyqFrequency: "high",
        expectedMarks: 20,
        sampleNotes: "Compare at least 10 recent peer-reviewed papers and state measurable objectives.",
      },
      {
        unitNumber: 2,
        title: "System Architecture & Implementation",
        topics: ["UML diagrams", "Tech stack selection", "Testing & benchmarks"],
        pyqFrequency: "high",
        expectedMarks: 40,
        sampleNotes: "Document module interfaces, dataset details, and ablation/performance metrics.",
      },
      {
        unitNumber: 3,
        title: "Thesis & Viva Preparation",
        topics: ["LaTeX/IEEE formatting", "Plagiarism check (<15%)", "Defense slides"],
        pyqFrequency: "high",
        expectedMarks: 40,
        sampleNotes: "Keep slides crisp (12–15 slides) focusing on problem, novelty, architecture, and live results.",
      },
    ],
    pyqs: [],
  },
];

export function getSubjectsBySemester(semester: number): Subject[] {
  return SUBJECTS.filter((s) => s.semester === semester);
}

export function getSubjectBySlug(slug: string): Subject | undefined {
  return SUBJECTS.find((s) => s.slug === slug);
}

export function searchSubjects(query: string): Subject[] {
  const q = query.trim().toLowerCase();
  if (!q) return SUBJECTS;
  return SUBJECTS.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.code.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.units.some(
        (u) =>
          u.title.toLowerCase().includes(q) ||
          u.topics.some((t) => t.toLowerCase().includes(q))
      )
  );
}
