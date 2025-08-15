import type { LucideIcon } from "lucide-react";
import { Landmark, Sigma, FlaskConical, Feather, BrainCircuit, Atom, Calculator, Code } from "lucide-react";

export interface Resource {
  name: string;
  type: 'PDF' | 'Video' | 'Link';
  url: string;
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Topic {
  id: string;
  title: string;
  overview: string;
  notes: string;
  resources: Resource[];
  quiz?: Question[];
}

export interface Subject {
  id:string;
  name: string;
  icon: LucideIcon;
  description: string;
  colorClass: string;
  topics: Topic[];
}

export const subjects: Subject[] = [
  {
    id: "social-studies",
    name: "Social Studies",
    icon: Landmark,
    description: "Journey through time and across cultures.",
    colorClass: 'from-blue-500 to-blue-700',
    topics: [
      { 
        id: "world-war-2", 
        title: "World War II", 
        overview: "A comprehensive study of the global conflict that lasted from 1939 to 1945, involving the great powers of the world.",
        notes: `World War II was the deadliest conflict in human history, marked by 70 to 85 million fatalities. It was a total war, which directly involved more than 100 million people from more than 30 countries.

Causes of the War:
- Treaty of Versailles: The harsh terms imposed on Germany after WWI, including massive reparations and the 'War Guilt Clause', caused deep resentment.
- Rise of Fascism and Nazism: Aggressive, nationalistic ideologies took hold in Italy (Mussolini) and Germany (Hitler). Hitler's desire for 'Lebensraum' (living space) drove expansionist policies.
- Appeasement: Britain and France initially adopted a policy of appeasement, allowing Hitler to annex territories like Austria and the Sudetenland in the hope of avoiding another war.
- Invasion of Poland: Germany's invasion of Poland on September 1, 1939, was the final trigger, leading Britain and France to declare war.

Major Theaters of War:
1. European Theater:
   - The Blitzkrieg: Germany's 'lightning war' tactic quickly overwhelmed Poland, Denmark, Norway, Belgium, the Netherlands, and France.
   - Battle of Britain (1940): An air campaign waged by the Luftwaffe against the United Kingdom. The RAF's victory prevented a German invasion.
   - Operation Barbarossa (1941): Germany's massive invasion of the Soviet Union, opening the Eastern Front, the largest theater of war in history. The Battle of Stalingrad (1942-43) was a decisive turning point, marking the beginning of the end for the Third Reich.
   - D-Day (June 6, 1944): The Allied invasion of Normandy, which opened a second front in Western Europe and led to the liberation of France.
   - Battle of the Bulge (1944-45): Germany's last major offensive on the Western Front.

2. Pacific Theater:
   - Pearl Harbor (December 7, 1941): A surprise military strike by the Imperial Japanese Navy Air Service upon the United States against the naval base at Pearl Harbor, Hawaii Territory. This act led to the U.S. formally entering the war.
   - Battle of Midway (1942): A decisive naval battle that was a major turning point in the Pacific War. The U.S. Navy inflicted irreparable damage on the Japanese fleet.
   - Island Hopping: The Allied strategy of bypassing heavily fortified Japanese positions and instead concentrating on strategically important islands that were not well defended but capable of supporting the drive to the main islands of Japan.
   - Atomic Bombs: The war in the Pacific ended after the U.S. dropped atomic bombs on Hiroshima (August 6, 1945) and Nagasaki (August 9, 1945), leading to Japan's surrender on September 2, 1945.

The Holocaust:
The systematic, state-sponsored persecution and murder of six million Jews by the Nazi regime and its collaborators. Other groups were also targeted, including Roma, Poles, disabled people, and political opponents.

Consequences of the War:
- Creation of the United Nations (UN) to foster international co-operation and prevent future conflicts.
- The beginning of the Cold War between the two emerging superpowers: the United States and the Soviet Union.
- The division of Germany and the city of Berlin into four occupied zones.
- Decolonization: The war weakened European colonial powers, accelerating the process of decolonization in Asia and Africa.
- Economic recovery and the Marshall Plan in Europe.`,
        resources: [
          { name: "WWII Timeline.pdf", type: 'PDF', url: '#' },
          { name: "Crash Course History: WWII", type: 'Video', url: '#' },
        ],
        quiz: [
          {
            question: "What event is considered the primary trigger for the start of World War II in Europe?",
            options: ["The bombing of Pearl Harbor", "The signing of the Treaty of Versailles", "The invasion of Poland by Germany", "The Battle of Britain"],
            correctAnswer: "The invasion of Poland by Germany",
            explanation: "Germany's invasion of Poland on September 1, 1939, led Britain and France to declare war on Germany, officially starting WWII in Europe."
          },
          {
            question: "What was the name of the Allied strategy in the Pacific Theater?",
            options: ["Blitzkrieg", "Island Hopping", "Trench Warfare", "Guerrilla Warfare"],
            correctAnswer: "Island Hopping",
            explanation: "The Allied strategy in the Pacific was called 'Island Hopping,' which involved capturing key islands to use as bases for the next advance towards Japan."
          },
          {
            question: "The Battle of Stalingrad was a turning point on which front?",
            options: ["The Western Front", "The Pacific Theater", "The Eastern Front", "The North African Campaign"],
            correctAnswer: "The Eastern Front",
            explanation: "The Battle of Stalingrad (1942-43) was a decisive Soviet victory that halted the German advance into the Soviet Union and marked a major turning point on the Eastern Front."
          }
        ]
      },
      {
        id: "cold-war",
        title: "The Cold War",
        overview: "A period of geopolitical tension between the United States and the Soviet Union and their respective allies, the Western Bloc and the Eastern Bloc.",
        notes: `The Cold War (1947–1991) was a sustained state of political and military tension between powers in the Western Bloc (the United States, its NATO allies and others) and powers in the Eastern Bloc (the Soviet Union and its allies in the Warsaw Pact).

Key Concepts:
- Iron Curtain: A term coined by Winston Churchill to describe the political boundary dividing Europe into two separate areas from the end of World War II in 1945 until the end of the Cold War in 1991.
- Containment: A U.S. policy using numerous strategies to prevent the spread of communism abroad. A component of the Cold War, this policy was a response to a series of moves by the Soviet Union to enlarge its communist sphere of influence in Eastern Europe, China, Korea, and Vietnam.
- Truman Doctrine (1947): The principle that the US should give support to countries or peoples threatened by Soviet forces or communist insurrection.
- Marshall Plan (1948): A U.S. program providing aid to Western Europe following the devastation of World War II.

Proxy Wars:
The two superpowers avoided direct military conflict, instead supporting opposing sides in regional conflicts.
- Korean War (1950-1953): A war between North Korea (with the support of China and the Soviet Union) and South Korea (with the support of the United Nations, principally the United States).
- Vietnam War (1955-1975): A long, costly and divisive conflict that pitted the communist government of North Vietnam against South Vietnam and its principal ally, the United States.
- Soviet-Afghan War (1979-1989): A conflict wherein insurgent groups known as the mujahideen, as well as smaller Maoist groups, fought a nine-year guerrilla war against the Soviet Army and the Democratic Republic of Afghanistan government. The mujahideen were backed by the US.

The Arms Race & Space Race:
- Arms Race: A competition for supremacy in nuclear warfare between the United States, the Soviet Union, and their respective allies during the Cold War.
- Mutually Assured Destruction (MAD): A doctrine of military strategy and national security policy in which a full-scale use of nuclear weapons by two or more opposing sides would cause the complete annihilation of both the attacker and the defender.
- Space Race: A 20th-century competition between two Cold War rivals, the Soviet Union (US) and the United States (US), for supremacy in spaceflight capability. It had its origins in the ballistic missile-based nuclear arms race between the two nations following World War II.

End of the Cold War:
- DÃ©tente: A period of improved relations between the United States and the Soviet Union that began tentatively in 1971.
- Glasnost (openness) and Perestroika (restructuring): Policies introduced by Soviet leader Mikhail Gorbachev in the late 1980s that led to greater political freedom and economic reform.
- Fall of the Berlin Wall (1989): The symbolic end of the Iron Curtain.
- Dissolution of the Soviet Union (1991): The official end of the Cold War.`,
        resources: []
      },
      {
        id: 'american-revolution',
        title: 'The American Revolution',
        overview: 'The colonial revolt that took place between 1765 and 1783.',
        notes: 'The American Revolution was a political upheaval where the Thirteen Colonies in North America joined together to break free from the British Empire, combining to become the United States of America.',
        resources: []
      },
      {
        id: 'french-revolution',
        title: 'The French Revolution',
        overview: 'A period of far-reaching social and political upheaval in France.',
        notes: 'The French Revolution (1789–1799) was a period of radical social and political change that had a lasting impact on French history and modern Europe.',
        resources: []
      },
      {
        id: 'ancient-greece',
        title: 'Ancient Greece',
        overview: 'The civilization belonging to a period of Greek history from the Greek Dark Ages of the 12th–9th centuries BC to the end of antiquity.',
        notes: 'Ancient Greece was a civilization that dominated much of the Mediterranean world for hundreds of years. Its culture, philosophy, and political systems have had a profound influence on Western civilization.',
        resources: []
      },
      {
        id: 'ancient-rome',
        title: 'Ancient Rome',
        overview: 'A civilization that grew from a small agricultural community founded on the Italian Peninsula in the 10th century BC.',
        notes: 'From its origins as a small city-state on the Tiber River in Italy, Rome grew to become one of the largest empires in the ancient world, with a rich history of politics, warfare, and cultural achievements.',
        resources: []
      },
      {
        id: 'the-renaissance',
        title: 'The Renaissance',
        overview: 'A period in European history, from the 14th to the 17th century, regarded as the cultural bridge between the Middle Ages and modern history.',
        notes: 'The Renaissance was a fervent period of European cultural, artistic, political and economic “rebirth” following the Middle Ages. It was characterized by a surge of interest in Classical scholarship and values.',
        resources: []
      },
      {
        id: 'the-industrial-revolution',
        title: 'The Industrial Revolution',
        overview: 'The transition to new manufacturing processes in Europe and the United States, in the period from about 1760 to sometime between 1820 and 1840.',
        notes: 'The Industrial Revolution was a period of major industrialization that saw the mechanization of agriculture and textile manufacturing and a revolution in power, including steam ships and railroads, that affected social, cultural and economic conditions.',
        resources: []
      },
      {
        id: 'us-civil-rights-movement',
        title: 'The US Civil Rights Movement',
        overview: 'A decades-long struggle by African Americans to end institutionalized racial discrimination, disenfranchisement and racial segregation in the United States.',
        notes: 'The Civil Rights Movement was a struggle for social justice that took place mainly during the 1950s and 1960s for Black Americans to gain equal rights under the law in the United States.',
        resources: []
      },
      {
        id: 'globalization',
        title: 'Globalization',
        overview: 'The process of interaction and integration among people, companies, and governments worldwide.',
        notes: 'Globalization is the word used to describe the growing interdependence of the world’s economies, cultures, and populations, brought about by cross-border trade in goods and services, technology, and flows of investment, people, and information.',
        resources: []
      },
    ],
  },
  {
    id: "math",
    name: "Math",
    icon: Calculator,
    description: "Unlock the secrets of numbers and logic.",
    colorClass: 'from-red-500 to-red-700',
    topics: [
      { 
        id: "algebra-1", 
        title: "Algebra 1", 
        overview: "An introduction to the fundamental concepts of algebra, including variables, equations, and functions.",
        notes: `Algebra 1 is the foundation for all higher-level mathematics.

1.  Variables and Expressions:
    -   Variable: A symbol (usually a letter) used to represent a number.
    -   Expression: A combination of numbers, variables, and operations. Example: 3x + 5.

2.  Solving Linear Equations:
    -   Goal: Isolate the variable on one side of the equation.
    -   Use inverse operations (addition/subtraction, multiplication/division).
    -   Example: Solve 2x - 4 = 10
        -   Add 4 to both sides: 2x = 14
        -   Divide by 2: x = 7

3.  Inequalities:
    -   Symbols: < (less than), > (greater than), â‰¤ (less than or equal to), â‰¥ (greater than or equal to).
    -   Solving is similar to equations, but if you multiply or divide by a negative number, you must flip the inequality sign.
    -   Example: Solve -3x + 2 > 11
        -   Subtract 2: -3x > 9
        -   Divide by -3 and flip sign: x < -3

4.  Graphing Linear Equations:
    -   Standard Form: y = mx + b
    -   m = slope (rise/run)
    -   b = y-intercept (the point where the line crosses the y-axis).

5.  Systems of Equations:
    -   Two or more equations with the same variables.
    -   Methods for solving:
        -   Graphing: Find the point of intersection.
        -   Substitution: Solve one equation for one variable and substitute it into the other equation.
        -   Elimination: Add or subtract the equations to eliminate one variable.

6.  Polynomials:
    -   An expression of one or more terms (monomials).
    -   Operations: Add, subtract, multiply, and divide polynomials.
    -   Factoring: The reverse of multiplying. Finding what to multiply together to get an expression.
        -   Greatest Common Factor (GCF)
        -   Difference of Squares: aÂ² - bÂ² = (a - b)(a + b)
        -   Trinomials: xÂ² + bx + c = (x + p)(x + q) where p+q=b and p*q=c.

7.  Quadratic Equations:
    -   Standard Form: axÂ² + bx + c = 0
    -   Can be solved by:
        -   Factoring
        -   Completing the square
        -   Quadratic Formula: x = [-b Â± âˆš(bÂ² - 4ac)] / 2a`,
        resources: [
          { name: "Algebra Formulas Sheet.pdf", type: 'PDF', url: '#' },
        ],
        quiz: [
          {
            question: "What is the value of x in the equation 2x - 4 = 10?",
            options: ["5", "7", "14", "28"],
            correctAnswer: "7",
            explanation: "To solve for x, first add 4 to both sides of the equation to get 2x = 14. Then, divide both sides by 2 to get x = 7."
          },
          {
            question: "What is the y-intercept in the equation y = 3x + 5?",
            options: ["3", "5", "3x", "y"],
            correctAnswer: "5",
            explanation: "In the slope-intercept form y = mx + b, 'b' represents the y-intercept. In this equation, b is 5."
          }
        ]
      },
      {
        id: "geometry-basics",
        title: "Geometry Basics",
        overview: "An introduction to the basic principles of geometry, including points, lines, angles, and shapes.",
        notes: `Geometry is the branch of mathematics concerned with properties of space.

1.  Points, Lines, and Planes:
    -   Point: A location in space. It has no dimension.
    -   Line: A straight path of points that extends infinitely in two directions.
    -   Plane: A flat surface that extends infinitely in all directions.

2.  Angles:
    -   Formed by two rays with a common endpoint (vertex).
    -   Types of Angles:
        -   Acute: Less than 90Â°.
        -   Right: Exactly 90Â°.
        -   Obtuse: Greater than 90Â° but less than 180Â°.
        -   Straight: Exactly 180Â°.
    -   Complementary Angles: Two angles that add up to 90Â°.
    -   Supplementary Angles: Two angles that add up to 180Â°.

3.  Polygons:
    -   A closed figure made up of line segments.
    -   Classified by the number of sides (Triangle, Quadrilateral, Pentagon, Hexagon, etc.).
    -   Regular Polygon: All sides and angles are equal.

4.  Triangles:
    -   Sum of angles is always 180Â°.
    -   Classified by sides: Equilateral (3 equal sides), Isosceles (2 equal sides), Scalene (no equal sides).
    -   Classified by angles: Acute, Right, Obtuse.
    -   Pythagorean Theorem (for right triangles only): aÂ² + bÂ² = cÂ², where a and b are the legs and c is the hypotenuse.

5.  Quadrilaterals:
    -   Sum of angles is always 360Â°.
    -   Types:
        -   Parallelogram: Opposite sides are parallel.
        -   Rectangle: A parallelogram with four right angles.
        -   Square: A rectangle with four equal sides.
        -   Rhombus: A parallelogram with four equal sides.
        -   Trapezoid: Has exactly one pair of parallel sides.

6.  Circles:
    -   Radius (r): The distance from the center to any point on the circle.
    -   Diameter (d): The distance across the circle through the center (d = 2r).
    -   Circumference (Perimeter): C = 2Ï€r or C = Ï€d.
    -   Area: A = Ï€rÂ².`,
        resources: []
      },
      {
        id: 'algebra-2',
        title: 'Algebra 2',
        overview: 'Builds on the concepts learned in Algebra 1, with a focus on more advanced topics.',
        notes: 'Algebra 2 delves into more complex topics such as logarithms, matrices, and complex numbers, preparing students for higher-level mathematics.',
        resources: []
      },
      {
        id: 'trigonometry',
        title: 'Trigonometry',
        overview: 'The study of the relationships between the sides and angles of triangles.',
        notes: 'Trigonometry is a branch of mathematics that studies relationships between side lengths and angles of triangles. The field emerged in the Hellenistic world during the 3rd century BC from applications of geometry to astronomical studies.',
        resources: []
      },
      {
        id: 'pre-calculus',
        title: 'Pre-Calculus',
        overview: 'A course that combines concepts from algebra and trigonometry to prepare students for the study of calculus.',
        notes: 'Pre-calculus is a course of mathematics that is a prerequisite for the study of calculus. It covers a variety of topics including functions, graphing, and trigonometry.',
        resources: []
      },
      {
        id: 'calculus',
        title: 'Calculus',
        overview: 'The mathematical study of continuous change.',
        notes: 'Calculus is the mathematical study of continuous change, in the same way that geometry is the study of shape and algebra is the study of generalizations of arithmetic operations.',
        resources: []
      },
      {
        id: 'statistics',
        title: 'Statistics',
        overview: 'The discipline that concerns the collection, organization, analysis, interpretation, and presentation of data.',
        notes: 'Statistics is a branch of applied mathematics that involves the collection, description, analysis, and inference of conclusions from quantitative data.',
        resources: []
      },
      {
        id: 'linear-algebra',
        title: 'Linear Algebra',
        overview: 'A branch of mathematics that studies vectors, vector spaces, linear transformations, and systems of linear equations.',
        notes: 'Linear algebra is central to almost all areas of mathematics. For instance, linear algebra is fundamental in modern presentations of geometry, including for defining basic objects such as lines, planes and rotations.',
        resources: []
      },
      {
        id: 'discrete-mathematics',
        title: 'Discrete Mathematics',
        overview: 'The study of mathematical structures that are fundamentally discrete rather than continuous.',
        notes: 'In contrast to real numbers that have the property of varying "smoothly", the objects studied in discrete mathematics – such as integers, graphs, and statements in logic – do not vary smoothly in this way, but have distinct, separated values.',
        resources: []
      },
      {
        id: 'differential-equations',
        title: 'Differential Equations',
        overview: 'A mathematical equation that relates some function with its derivatives.',
        notes: 'In applications, the functions generally represent physical quantities, the derivatives represent their rates of change, and the differential equation defines a relationship between the two.',
        resources: []
      },
    ],
  },
  {
    id: "science",
    name: "Science",
    icon: Atom,
    description: "Explore the laws of the universe.",
    colorClass: 'from-green-500 to-green-700',
    topics: [
      { 
        id: "photosynthesis", 
        title: "Photosynthesis", 
        overview: "Learn how plants use sunlight, water, and carbon dioxide to create their own food and release oxygen.",
        notes: `Photosynthesis is the process used by plants, algae, and certain bacteria to convert light energy into chemical energy, through a process that converts carbon dioxide and water into glucose (sugar) and oxygen.

Overall Chemical Equation:
6COâ‚‚ (Carbon Dioxide) + 6Hâ‚‚O (Water) --(Light Energy)--> Câ‚†Hâ‚ â‚‚Oâ‚† (Glucose) + 6Oâ‚‚ (Oxygen)

Key Components:
-   Chloroplasts: The organelles within plant cells where photosynthesis takes place.
-   Chlorophyll: The green pigment inside chloroplasts that absorbs light energy. It absorbs red and blue light most effectively and reflects green light, which is why plants appear green.
-   Stomata: Small pores on the surface of leaves that allow for gas exchange (COâ‚‚ in, Oâ‚‚ out).

Two Stages of Photosynthesis:
1.  Light-Dependent Reactions:
    -   Location: Thylakoid membranes within the chloroplasts.
    -   Requires light energy.
    -   Water is split (photolysis) to release oxygen (Oâ‚‚), protons (H+), and electrons (e-).
    -   Light energy is captured and used to create two energy-carrying molecules: ATP (adenosine triphosphate) and NADPH (nicotinamide adenine dinucleotide phosphate).
    -   Summary: Converts light energy into chemical energy (ATP and NADPH).

2.  Calvin Cycle (Light-Independent Reactions):
    -   Location: Stroma, the fluid-filled space within the chloroplasts.
    -   Does not directly require light, but depends on the products of the light reactions (ATP and NADPH).
    -   Carbon dioxide from the atmosphere is 'fixed' into organic molecules.
    -   The chemical energy from ATP and NADPH is used to convert COâ‚‚ into glucose (Câ‚†Hâ‚ â‚‚Oâ‚†).
    -   Summary: Uses the chemical energy from the light reactions to synthesize sugar.

Factors Affecting the Rate of Photosynthesis:
-   Light Intensity: As light intensity increases, the rate of photosynthesis increases, up to a saturation point.
-   Carbon Dioxide Concentration: Similar to light, more COâ‚‚ increases the rate, up to a point.
-   Temperature: Photosynthesis has an optimal temperature range. Too hot or too cold, and the enzymes involved will not function properly, slowing the rate.
-   Water Availability: A shortage of water can slow or stop photosynthesis.
-   Wavelength of Light: Photosynthesis rates are highest under blue-violet and red light.`,
        resources: [
          { name: "Photosynthesis Diagram.pdf", type: 'PDF', url: '#' },
          { name: "Amoeba Sisters: Photosynthesis", type: 'Video', url: '#' },
        ]
      },
      {
        id: "cellular-respiration",
        title: "Cellular Respiration",
        overview: "The process by which organisms combine oxygen with foodstuff molecules, diverting the chemical energy in these substances into life-sustaining activities.",
        notes: `Cellular Respiration is the process that releases energy (ATP) by breaking down glucose and other food molecules in the presence of oxygen. It's the complementary process to photosynthesis.

Overall Chemical Equation:
Câ‚†Hâ‚ â‚‚Oâ‚† (Glucose) + 6Oâ‚‚ (Oxygen) --> 6COâ‚‚ (Carbon Dioxide) + 6Hâ‚‚O (Water) + ATP (Energy)

Location:
-   Takes place in the cytoplasm and mitochondria of eukaryotic cells.

Three Main Stages:
1.  Glycolysis ("splitting sugars"):
    -   Location: Cytoplasm.
    -   Anaerobic (does not require oxygen).
    -   A 6-carbon glucose molecule is broken down into two 3-carbon molecules of pyruvate.
    -   Net production: 2 ATP and 2 NADH.

2.  Krebs Cycle (or Citric Acid Cycle):
    -   Location: Mitochondrial matrix.
    -   Aerobic (requires oxygen, indirectly).
    -   The pyruvate from glycolysis is further broken down.
    -   For each glucose molecule, the cycle turns twice.
    -   Production (per glucose): 2 ATP, 6 NADH, 2 FADHâ‚‚, and 4 COâ‚‚ (which is exhaled).

3.  Electron Transport Chain (ETC) & Oxidative Phosphorylation:
    -   Location: Inner mitochondrial membrane.
    -   Aerobic (directly requires oxygen).
    -   The high-energy electrons from NADH and FADHâ‚‚ are passed along a series of protein complexes.
    -   As electrons are passed, their energy is used to pump protons (H+) across the membrane, creating a proton gradient.
    -   Chemiosmosis: Protons flow back across the membrane through an enzyme called ATP synthase, which generates a large amount of ATP.
    -   Oxygen acts as the final electron acceptor at the end of the chain, combining with electrons and protons to form water.
    -   Production: About 32-34 ATP.

Total ATP Yield:
-   Approximately 36-38 ATP molecules per one molecule of glucose.

Anaerobic Respiration (Fermentation):
-   Occurs when oxygen is not available.
-   Follows glycolysis.
-   Purpose: To regenerate NAD+ so that glycolysis can continue to produce a small amount of ATP.
-   Types:
    -   Lactic Acid Fermentation (in muscle cells): Pyruvate is converted to lactic acid.
    -   Alcoholic Fermentation (in yeast): Pyruvate is converted to alcohol and COâ‚‚.`,
        resources: []
      },
      {
        id: 'genetics-and-dna',
        title: 'Genetics and DNA',
        overview: 'The study of heredity and the variation of inherited characteristics.',
        notes: 'Genetics is the study of genes, genetic variation, and heredity in living organisms. It is generally considered a field of biology, but intersects frequently with many other life sciences.',
        resources: []
      },
      {
        id: 'evolution',
        title: 'Evolution',
        overview: 'The process by which different kinds of living organisms are thought to have developed and diversified from earlier forms during the history of the earth.',
        notes: 'Evolution is change in the heritable characteristics of biological populations over successive generations. These characteristics are the expressions of genes that are passed on from parent to offspring during reproduction.',
        resources: []
      },
      {
        id: 'chemistry-of-life',
        title: 'The Chemistry of Life',
        overview: 'The study of the chemical processes that occur in living organisms.',
        notes: 'Biochemistry, sometimes called biological chemistry, is the study of chemical processes within and relating to living organisms. It is a sub-discipline of both biology and chemistry.',
        resources: []
      },
      {
        id: 'human-anatomy-and-physiology',
        title: 'Human Anatomy and Physiology',
        overview: 'The study of the structure and function of the human body.',
        notes: 'Anatomy is the study of the structure and relationship between body parts. Physiology is the study of the function of body parts and the body as a whole.',
        resources: []
      },
      {
        id: 'ecology',
        title: 'Ecology',
        overview: 'The branch of biology that deals with the relations of organisms to one another and to their physical surroundings.',
        notes: 'Ecology is the study of the relationships between living organisms, including humans, and their physical environment. It seeks to understand the vital connections between plants and animals and the world around them.',
        resources: []
      },
      {
        id: 'newtons-laws-of-motion',
        title: 'Newton\'s Laws of Motion',
        overview: 'Three physical laws that, together, laid the foundation for classical mechanics.',
        notes: 'Newton\'s laws of motion are three physical laws that, together, laid the foundation for classical mechanics. They describe the relationship between a body and the forces acting upon it, and its motion in response to those forces.',
        resources: []
      },
      {
        id: 'thermodynamics',
        title: 'Thermodynamics',
        overview: 'The branch of physics that deals with heat, work, and temperature, and their relation to energy, radiation, and physical properties of matter.',
        notes: 'Thermodynamics is the branch of physics that deals with the relationships between heat and other forms of energy. In particular, it describes how thermal energy is converted to and from other forms of energy and how it affects matter.',
        resources: []
      },
      {
        id: 'electricity-and-magnetism',
        title: 'Electricity and Magnetism',
        overview: 'The study of the electromagnetic force, which is one of the four fundamental forces of nature.',
        notes: 'Electricity and magnetism are two related phenomena produced by the electromagnetic force. Together, they form the basis for electromagnetism, a key branch of physics.',
        resources: []
      },
    ],
  },
  {
    id: "english",
    name: "English",
    icon: Feather,
    description: "Master the art of language and story.",
    colorClass: 'from-amber-500 to-amber-700',
    topics: [
       { 
        id: "shakespeare", 
        title: "Shakespeare's Tragedies", 
        overview: "An analysis of William Shakespeare's most famous tragic plays, such as Hamlet, Macbeth, and Romeo and Juliet.",
        notes: `William Shakespeare's tragedies are a cornerstone of Western literature, exploring profound themes of human nature.

Common Elements of Shakespearean Tragedy:
-   Tragic Hero: A protagonist of high status whose downfall is brought about by a combination of a personal failing (tragic flaw or 'hamartia') and external circumstances (fate).
-   Tragic Flaw (Hamartia): A flaw in the character of the protagonist that brings the protagonist to ruin or sorrow. Examples include ambition (Macbeth), indecisiveness (Hamlet), and jealousy (Othello).
-   Supernatural Elements: Ghosts, witches, and prophecies often play a role in influencing the characters' actions and foreshadowing events.
-   Internal and External Conflicts: The hero struggles with their own conscience as well as with outside forces.
-   Catharsis: The audience experiences a purging of emotions (pity and fear) at the end of the play, leaving them with a sense of relief and understanding.
-   Restoration of Order: The play ends with the death of the protagonist and the restoration of social and political order.

Key Tragedies:
1.  *Hamlet*:
    -   Protagonist: Prince Hamlet of Denmark.
    -   Tragic Flaw: Indecisiveness, procrastination, melancholy.
    -   Plot: The ghost of Hamlet's father appears and reveals he was murdered by Hamlet's uncle, Claudius, who has now married Hamlet's mother. Hamlet seeks revenge but struggles with the moral and philosophical implications of the act.
    -   Key Quote: "To be, or not to be, that is the question."

2.  *Macbeth*:
    -   Protagonist: Macbeth, a Scottish general.
    -   Tragic Flaw: Unchecked ambition.
    -   Plot: Three witches prophesy that Macbeth will be king. Spurred on by this and his wife, Lady Macbeth, he murders King Duncan and takes the throne. Guilt and paranoia consume him, leading to more bloodshed and his eventual downfall.
    -   Key Quote: "Is this a dagger which I see before me, The handle toward my hand?"

3.  *Romeo and Juliet*:
    -   Protagonists: Romeo Montague and Juliet Capulet.
    -   Tragic Flaw: Haste, impetuousness, acting on emotion without thought.
    -   Plot: The children of two warring families fall in love. Their secret marriage and attempts to be together are thwarted by fate, feuds, and miscommunication, leading to their tragic suicides.
    -   Key Quote: "For never was a story of more woe / Than this of Juliet and her Romeo."

Literary Devices:
-   Soliloquy: A speech where a character speaks their thoughts aloud, alone on stage.
-   Aside: A brief comment made by a character directly to the audience, unheard by other characters.
-   Dramatic Irony: When the audience knows something the characters do not.
-   Foil: A character who contrasts with another character (usually the protagonist) to highlight particular qualities of the other character. (e.g., Laertes is a foil to Hamlet).`,
        resources: [
          { name: "Intro to Shakespeare.pdf", type: 'PDF', url: '#' },
        ]
      },
       {
         id: "literary-devices",
         title: "Literary Devices",
         overview: "Understand the techniques writers use to create specific artistic and narrative effects.",
         notes: `Literary devices are techniques that writers use to convey a deeper meaning that goes beyond what's on the page.

1.  Figurative Language:
    -   Simile: A comparison between two unlike things using "like" or "as". (e.g., "She is as innocent as an angel.")
    -   Metaphor: A direct comparison between two unlike things without using "like" or "as". (e.g., "Her heart is a block of ice.")
    -   Personification: Giving human qualities or abilities to inanimate objects or animals. (e.g., "The wind whispered through the trees.")
    -   Hyperbole: An extreme exaggeration used for emphasis or humor. (e.g., "I'm so hungry I could eat a horse.")
    -   Onomatopoeia: A word that imitates the sound it represents. (e.g., "buzz," "thump," "hiss").

2.  Sound Devices:
    -   Alliteration: The repetition of the same consonant sounds at the beginning of words that are close together. (e.g., "Peter Piper picked a peck of pickled peppers.")
    -   Assonance: The repetition of vowel sounds within words. (e.g., "The rain in Spain falls mainly on the plain.")
    -   Consonance: The repetition of consonant sounds within or at the end of a word. (e.g., "Mike likes his new bike.")

3.  Narrative and Plot Devices:
    -   Foreshadowing: Hints or clues about what will happen later in the story.
    -   Flashback: An interruption in the present action of a plot to show events that happened at an earlier time.
    -   Irony:
        -   Verbal Irony: Saying the opposite of what you mean (sarcasm is a form of this).
        -   Situational Irony: When the outcome of a situation is the opposite of what was expected.
        -   Dramatic Irony: When the audience knows more than the characters.
    -   Symbolism: The use of objects, people, or ideas to represent something else. (e.g., a dove represents peace).
    -   Imagery: Language that appeals to the five senses (sight, sound, smell, taste, touch). It helps to create a mental picture for the reader.

4.  Character Devices:
    -   Protagonist: The main character.
    -   Antagonist: The character or force in conflict with the protagonist.
    -   Foil: A character who contrasts with the protagonist to highlight their traits.`,
         resources: []
       },
       {
        id: 'grammar-and-punctuation',
        title: 'Grammar and Punctuation',
        overview: 'The rules governing the composition of clauses, phrases, and words in any given natural language.',
        notes: 'Grammar is the set of structural rules governing the composition of clauses, phrases, and words in any given natural language. Punctuation is the use of spacing, conventional signs (called punctuation marks), and certain typographical devices as aids to the understanding and correct reading of written text.',
        resources: []
      },
      {
        id: 'essay-writing',
        title: 'Essay Writing',
        overview: 'Learn how to write a clear, concise, and well-structured essay.',
        notes: 'An essay is, generally, a piece of writing that gives the author\'s own argument — but the definition is vague, overlapping with those of a letter, a paper, an article, a pamphlet, and a short story.',
        resources: []
      },
      {
        id: 'poetry-analysis',
        title: 'Poetry Analysis',
        overview: 'The process of investigating a poem\'s form, content, structural semiotics and history in an informed way.',
        notes: 'Poetry analysis is the process of reviewing a poem\'s content and structure to understand its meaning and the poet\'s message. This can involve examining the poem\'s language, rhyme scheme, rhythm, and figurative language.',
        resources: []
      },
      {
        id: 'to-kill-a-mockingbird',
        title: 'To Kill a Mockingbird by Harper Lee',
        overview: 'A novel by Harper Lee published in 1960. Instantly successful, it is widely read in high schools and middle schools in the United States.',
        notes: 'To Kill a Mockingbird is a novel by Harper Lee that was published in 1960. It tells the story of the narrator\'s childhood in a small Southern town and the moral and ethical lessons she learns from her father, a lawyer who defends a black man accused of raping a white woman.',
        resources: []
      },
      {
        id: 'the-great-gatsby',
        title: 'The Great Gatsby by F. Scott Fitzgerald',
        overview: 'A 1925 novel by American writer F. Scott Fitzgerald. Set in the Jazz Age on Long Island, the novel depicts narrator Nick Carraway\'s interactions with mysterious millionaire Jay Gatsby and Gatsby\'s obsession to reunite with his former love, Daisy Buchanan.',
        notes: 'The Great Gatsby is a 1925 novel by American writer F. Scott Fitzgerald. It is a story of the American dream, the Jazz Age, and the destructive power of love and obsession.',
        resources: []
      },
      {
        id: '1984-by-george-orwell',
        title: '1984 by George Orwell',
        overview: 'A dystopian social science fiction novel and cautionary tale by English writer George Orwell.',
        notes: '1984 is a dystopian novel by George Orwell published in 1949. The novel is set in Airstrip One, a province of the superstate Oceania in a world of perpetual war, omnipresent government surveillance, and public manipulation.',
        resources: []
      },
      {
        id: 'the-catcher-in-the-rye',
        title: 'The Catcher in the Rye by J.D. Salinger',
        overview: 'A novel by J. D. Salinger, partially published in serial form in 1945–1946 and as a novel in 1951.',
        notes: 'The Catcher in the Rye is a novel by J. D. Salinger that was published in 1951. It is a story about a cynical teenage boy named Holden Caulfield who has been expelled from a prestigious prep school and is trying to find his place in the world.',
        resources: []
      },
      {
        id: 'lord-of-the-flies',
        title: 'Lord of the Flies by William Golding',
        overview: 'A 1954 novel by Nobel Prize-winning British author William Golding.',
        notes: 'Lord of the Flies is a 1dystopian novel by William Golding that was published in 1954. It is a story about a group of British schoolboys who are stranded on a deserted island and their disastrous attempt to govern themselves.',
        resources: []
      }
    ]
  },
];

export const getSubjectById = (id: string): Subject | undefined => {
    return subjects.find(s => s.id === id);
}

export const getTopicById = (subjectId: string, topicId: string): Topic | undefined => {
    const subject = getSubjectById(subjectId);
    return subject?.topics.find(t => t.id === topicId);
}
