import { useEffect, useRef, useState } from "react";

type ContentPage = {
  id: string;
  title: string;
  accent: string;
  lead: string;
  points: { title: string; text: string }[];
  highlight?: string;
  source: string;
};

const goodSections: ContentPage[] = [
  {
    id: "good-health",
    title: "Ιατρική και Υγεία",
    accent: "Από την έγκαιρη ένδειξη στην εξατομικευμένη φροντίδα.",
    lead: "Η ΤΝ λειτουργεί ως δεύτερο ζευγάρι ματιών για τον γιατρό — αναλύει περισσότερα δεδομένα, χωρίς να αντικαθιστά την κλινική κρίση.",
    points: [
      {
        title: "Ιατρική απεικόνιση",
        text: "Εντοπίζει μοτίβα σε ακτινογραφίες, αξονικές και μαγνητικές που μπορεί να διαφύγουν από το ανθρώπινο μάτι.",
      },
      {
        title: "Νέα φάρμακα",
        text: "Επιταχύνει την αναζήτηση δραστικών ουσιών και περιορίζει χρόνο και κόστος ανάπτυξης.",
      },
      {
        title: "Συνεχής φροντίδα",
        text: "Wearables, τηλεϊατρική και ψηφιακοί βοηθοί φέρνουν την παρακολούθηση στην καθημερινότητα.",
      },
      {
        title: "Λιγότερη γραφειοκρατία",
        text: "Μειώνει διοικητικό φόρτο, σφάλματα συνταγογράφησης και χρόνους αναμονής.",
      },
    ],
    highlight: "Προϋπόθεση: ασφαλή δεδομένα και ισότιμη πρόσβαση για κάθε ασθενή.",
    source: "WHO · Artificial Intelligence for Health",
  },
  {
    id: "good-education",
    title: "Εκπαίδευση χωρίς αποκλεισμούς",
    accent: "Η ίδια τάξη. Διαφορετικές διαδρομές μάθησης.",
    lead: "Το περιεχόμενο και ο ρυθμός μπορούν να προσαρμόζονται στις ανάγκες κάθε μαθητή, ενώ ο εκπαιδευτικός παραμένει ο βασικός παιδαγωγικός οδηγός.",
    points: [
      {
        title: "Εξατομίκευση",
        text: "Προσαρμοστικές πλατφόρμες μεταβάλλουν δυσκολία, ρυθμό και ασκήσεις με βάση την πρόοδο.",
      },
      {
        title: "Προσβασιμότητα",
        text: "Κείμενο σε ήχο, αυτόματοι υπότιτλοι και ζωντανή μετάφραση περιορίζουν γλωσσικά και αισθητηριακά εμπόδια.",
      },
      {
        title: "Άμεση στήριξη",
        text: "Βοηθοί διαθέσιμοι όλο το εικοσιτετράωρο απαντούν σε βασικές ερωτήσεις και οργανώνουν τη μελέτη.",
      },
      {
        title: "Χρόνος για διδασκαλία",
        text: "Η υποβοηθούμενη αξιολόγηση μειώνει επαναληπτικές εργασίες και επιστρέφει χρόνο στον εκπαιδευτικό.",
      },
    ],
    highlight:
      "Η πρόκληση: ιδιωτικότητα, ψηφιακή ανισότητα και διατήρηση της αυτονομίας του μαθητή.",
    source: "UNESCO · Guidance for Generative AI in Education · 2023",
  },
  {
    id: "good-environment",
    title: "Περιβάλλον και ανθεκτικότητα",
    accent: "Να βλέπουμε την αλλαγή πριν γίνει κρίση.",
    lead: "Δορυφορικά δεδομένα και προγνωστικά μοντέλα μετατρέπουν τεράστιες ροές πληροφορίας σε έγκαιρη προειδοποίηση και πιο αποδοτική χρήση φυσικών πόρων.",
    points: [
      {
        title: "Έγκαιρη προειδοποίηση",
        text: "Παρακολουθεί φυσικές καταστροφές, εκπομπές μεθανίου, βιοποικιλότητα και κλιματικές μεταβολές.",
      },
      {
        title: "Έξυπνη γεωργία",
        text: "Βελτιστοποιεί νερό, λίπασμα και φυτοπροστασία ανάλογα με τις πραγματικές ανάγκες κάθε καλλιέργειας.",
      },
      {
        title: "Κυκλική οικονομία",
        text: "Βελτιώνει τη διαλογή υλικών, μειώνει απόβλητα και ενισχύει την επαναχρησιμοποίηση.",
      },
      {
        title: "Πυρκαγιές και ξηρασία",
        text: "Χαρτογραφεί απώλειες μετά από πυρκαγιές και εντοπίζει περιοχές αυξημένου κινδύνου.",
      },
    ],
    highlight: "Η πράσινη AI οφείλει να μετρά και να μειώνει το δικό της ενεργειακό αποτύπωμα.",
    source: "UNEP · Google Sustainability · SESAME",
  },
  {
    id: "good-aid",
    title: "Ανθρωπιστική Βοήθεια",
    accent: "Ταχύτερα δεδομένα. Ταχύτερη βοήθεια.",
    lead: "Σε μια κρίση, ο χρόνος είναι κρίσιμος. Η ΤΝ συνδυάζει δορυφορικές εικόνες και δεδομένα πεδίου ώστε η υποστήριξη να φτάνει νωρίτερα στους ανθρώπους.",
    points: [
      {
        title: "Εντοπισμός αναγκών",
        text: "Η GiveDirectly χαρτογράφησε πληγείσες περιοχές και έστειλε οικονομική βοήθεια απευθείας σε κινητά.",
      },
      {
        title: "Γρηγορότερη ανάλυση",
        text: "Η Mercy Corps μείωσε στο μισό τον χρόνο σύνταξης εκθέσεων μετά από καταστροφές.",
      },
      {
        title: "Υγεία προσφύγων",
        text: "Εργαλεία εντοπίζουν ανάγκες εμβολιασμού και λειτουργούν ακόμη και offline σε παλαιότερες συσκευές.",
      },
      {
        title: "Πρόληψη",
        text: "Προβλέψεις πλημμυρών επιτρέπουν προειδοποιήσεις και προκαταβολική οικονομική υποστήριξη.",
      },
    ],
    highlight:
      "Ο άνθρωπος παραμένει στο κέντρο: ιδιωτικότητα, έλεγχος και επιβεβαίωση κάθε κρίσιμης πληροφορίας.",
    source: "GiveDirectly · Mercy Corps · IRC · UNHCR",
  },
  {
    id: "good-poverty",
    title: "Καταπολέμηση της Φτώχειας",
    accent: "Μικρή τεχνολογία, μεγάλη εμβέλεια.",
    lead: "Ελαφριά, εξειδικευμένα μοντέλα μπορούν να λειτουργήσουν σε απλά κινητά, με περιορισμένο δίκτυο και στις γλώσσες των κοινοτήτων που εξυπηρετούν.",
    points: [
      {
        title: "Ενεργειακή φτώχεια",
        text: "Στην Ελλάδα, νευρωνικά δίκτυα αναλύουν για πρώτη φορά το πρόβλημα με έμφαση στις ορεινές περιοχές.",
      },
      {
        title: "Small AI",
        text: "Μικρά μοντέλα προσφέρουν χρήσιμες υπηρεσίες χωρίς ακριβό εξοπλισμό ή μόνιμη σύνδεση.",
      },
      {
        title: "AgriConnect",
        text: "Αναλύσεις εδάφους φτάνουν στους αγρότες της Ινδίας στη μητρική τους γλώσσα, εκεί όπου λείπουν γεωπόνοι.",
      },
      {
        title: "Βασικές υποδομές",
        text: "Ηλεκτρισμός, δίκτυα και κυβερνοπροστασία είναι απαραίτητα για να μη διευρυνθεί το ψηφιακό χάσμα.",
      },
    ],
    highlight:
      "Το 40% των θέσεων εργασίας παγκοσμίως ενδέχεται να μετασχηματιστεί ή να επηρεαστεί.",
    source: "World Bank · IMF · Ελληνικό Μεσογειακό Πανεπιστήμιο",
  },
  {
    id: "good-transport",
    title: "Δημόσιες Συγκοινωνίες",
    accent: "Προσβάσιμες, ασφαλείς και αποδοτικές μετακινήσεις.",
    lead: "Chatbots, υπολογιστική όραση και προγνωστικά μοντέλα βελτιώνουν ήδη την εμπειρία του επιβάτη και τη λειτουργία των δικτύων.",
    points: [
      {
        title: "Προσβασιμότητα",
        text: "Νοηματική γλώσσα σε πραγματικό χρόνο και καθοδήγηση μέσω κάμερας υποστηρίζουν επιβάτες με αναπηρία.",
      },
      {
        title: "Ασφάλεια",
        text: "Συστήματα παρακολουθούν κόπωση οδηγών, τυφλά σημεία και μη εξουσιοδοτημένη είσοδο σε σήραγγες.",
      },
      {
        title: "Έξυπνη ενέργεια",
        text: "Η φόρτιση ηλεκτρικών λεωφορείων και ο αερισμός σταθμών προσαρμόζονται στην πραγματική ζήτηση.",
      },
      {
        title: "Αποδεδειγμένο όφελος",
        text: "Σε εφαρμογές Ισπανίας και Βαρκελώνης, το ενεργειακό κόστος μειώθηκε περίπου κατά ένα τέταρτο.",
      },
    ],
    highlight:
      "Η επόμενη στάση απαιτεί GDPR, εξηγήσιμα μοντέλα και μικρότερη ενεργειακή κατανάλωση.",
    source: "UITP · Artificial Intelligence in Public Transport · 2025",
  },
];

const creativeSections: ContentPage[] = [
  {
    id: "creative-intro",
    title: "Μια νέα παρουσία στην τάξη",
    accent: "Από εργαλείο συνομιλίας σε μαθησιακό συνεργάτη.",
    lead: "Το ChatGPT εισέρχεται στις σχολικές αίθουσες, στην εκπαίδευση εκπαιδευτικών και στα πανεπιστήμια — αλλάζοντας τον τρόπο που αντιλαμβανόμαστε μάθηση και αξιολόγηση.",
    points: [
      {
        title: "Νέος ρόλος",
        text: "Δεν λειτουργεί μόνο ως πηγή απαντήσεων, αλλά ως χώρος διαλόγου, διερεύνησης και δοκιμής ιδεών.",
      },
      {
        title: "Νέα ερώτηση",
        text: "Το ζητούμενο μετακινείται από το «τι γνωρίζει ο μαθητής;» στο «πώς σκέφτεται και τι δημιουργεί;».",
      },
    ],
    highlight: "Η τεχνολογία αλλάζει γρήγορα· ο παιδαγωγικός σκοπός πρέπει να παραμένει σταθερός.",
    source: "Liu et al. · 2023",
  },
  {
    id: "creative-review",
    title: "Τι μελετά η έρευνα",
    accent: "Ένα πεδίο που αναπτύσσεται ταχύτερα από τα συμπεράσματά του.",
    lead: "Η βιβλιογραφία για την παραγωγική ΤΝ αυξάνεται ραγδαία, όμως οι μελέτες που εξετάζουν ειδικά τη δημιουργικότητα παραμένουν περιορισμένες.",
    points: [
      {
        title: "Εννοιολογικά πλαίσια",
        text: "Ανασκοπήσεις επιχειρούν να ορίσουν τον ρόλο της ΤΝ στη δημιουργική διαδικασία.",
      },
      {
        title: "Δημιουργικές δραστηριότητες",
        text: "Chatbots χρησιμοποιούνται για ιδεασμό, αφήγηση και εναλλακτικές προσεγγίσεις ενός προβλήματος.",
      },
      {
        title: "Μελέτες περίπτωσης",
        text: "Πραγματικές τάξεις αποκαλύπτουν τόσο δυνατότητες όσο και κινδύνους εξάρτησης.",
      },
    ],
    highlight:
      "Χρειαζόμαστε περισσότερα δεδομένα για το πότε η AI ενισχύει — και πότε περιορίζει — τη δημιουργικότητα.",
    source: "Urmeneta & Roméro · 2025",
  },
  {
    id: "creative-method",
    title: "Πώς εξετάστηκε",
    accent: "Η δημιουργικότητα ως διαδικασία, όχι ως τελικό προϊόν.",
    lead: "Η ποιοτική έρευνα πραγματοποιήθηκε στην ανώτατη εκπαίδευση με εν ενεργεία και μελλοντικούς εκπαιδευτικούς.",
    points: [
      {
        title: "Παραγωγή ιδεών",
        text: "Οι συμμετέχοντες χρησιμοποίησαν το ChatGPT για αφετηρίες, εναλλακτικές και ανάπτυξη μιας αρχικής σκέψης.",
      },
      {
        title: "Αφηγηματικά κείμενα",
        text: "Δοκίμασαν διαφορετικές δομές και εξέλιξαν ιστορίες μέσα από επαναληπτικό διάλογο.",
      },
      {
        title: "Σχεδιασμός μαθημάτων",
        text: "Μετέτρεψαν ιδέες σε δραστηριότητες και παιδαγωγικά σενάρια για πραγματικές τάξεις.",
      },
    ],
    highlight: "Η αξιολόγηση εστίασε στη συμμετοχή, την αναθεώρηση και την προσωπική συμβολή.",
    source: "Ποιοτική ερευνητική προσέγγιση · Ανώτατη εκπαίδευση",
  },
  {
    id: "creative-results",
    title: "Μεικτά αποτελέσματα",
    accent: "Περισσότερο περιεχόμενο δεν σημαίνει βαθύτερη μάθηση.",
    lead: "Οι φοιτητές που χρησιμοποίησαν ChatGPT για τη σύνταξη δοκιμίου δεν παρουσίασαν απαραίτητα καλύτερη κατανόηση ή ικανότητα μεταφοράς της γνώσης.",
    points: [
      {
        title: "Κατανόηση",
        text: "Η ευκολότερη παραγωγή ενός κειμένου δεν εγγυάται ότι ο μαθητής κατανόησε το θέμα σε βάθος.",
      },
      {
        title: "Μεταφορά γνώσης",
        text: "Η έτοιμη απάντηση δεν βελτίωσε αυτόματα την εφαρμογή των εννοιών σε ένα νέο πλαίσιο.",
      },
      {
        title: "Κρίσιμη διάκριση",
        text: "Το αποτέλεσμα μπορεί να φαίνεται ολοκληρωμένο ενώ η μαθησιακή διαδικασία έχει παρακαμφθεί.",
      },
    ],
    highlight: "Η παραγωγή περιεχομένου από AI δεν ισοδυναμεί από μόνη της με ουσιαστική μάθηση.",
    source: "Wong & Qiu · 2026",
  },
  {
    id: "creative-discussion",
    title: "Η παιδαγωγική κάνει τη διαφορά",
    accent: "Η δημιουργικότητα χρειάζεται τριβή.",
    lead: "Η αξία του ChatGPT εξαρτάται κυρίως από το πώς εντάσσεται στη δραστηριότητα και όχι απλώς από το αν είναι διαθέσιμο.",
    points: [
      {
        title: "Κίνδυνος εξάρτησης",
        text: "Η υπερβολική προσκόλληση στις πρώτες προτάσεις της AI μπορεί να περιορίσει την προσωπική εξερεύνηση.",
      },
      {
        title: "Δημιουργική προσπάθεια",
        text: "Πειραματισμός, αποτυχία, αναθεώρηση και αντιμετώπιση δυσκολιών παραμένουν αναγκαία.",
      },
      {
        title: "Ευάλωτοι αρχάριοι",
        text: "Όσοι έχουν χαμηλότερη δημιουργική αυτοπεποίθηση είναι πιθανότερο να παραχωρήσουν τον έλεγχο στο εργαλείο.",
      },
    ],
    highlight:
      "Η AI πρέπει να διευρύνει τις επιλογές, όχι να αποφασίζει ποια ιδέα αξίζει να ακολουθηθεί.",
    source: "Krajcer et al. · 2026",
  },
  {
    id: "creative-conclusion",
    title: "Co-pilot της σκέψης",
    accent: "Υποστήριξη, όχι υποκατάσταση.",
    lead: "Το ChatGPT μπορεί να ενισχύσει τη δημιουργικότητα όταν ο μαθητής παραμένει ο δημιουργός και το εργαλείο λειτουργεί ως συνομιλητής.",
    points: [
      {
        title: "Ενεργή συμμετοχή",
        text: "Ο μαθητής ξεκινά με δικές του ερωτήσεις και διατηρεί την ευθύνη της κατεύθυνσης.",
      },
      {
        title: "Κριτική αξιολόγηση",
        text: "Ελέγχει απαντήσεις, πηγές, παραδοχές και πιθανές προκαταλήψεις.",
      },
      {
        title: "Προσωπική συμβολή",
        text: "Μετασχηματίζει το υλικό με δική του φωνή, εμπειρία και δημιουργική κρίση.",
      },
    ],
    highlight:
      "Η καλύτερη χρήση της AI δεν αφαιρεί τη σκέψη· δημιουργεί περισσότερο χώρο γι’ αυτήν.",
    source: "Κεντρικό μήνυμα · Δημιουργικότητα στην Εκπαίδευση",
  },
];

const navigation = [
  { id: "trust-intro", label: "Προκατάληψη στην Τεχνητή Νοημοσύνη", group: "trust" },
  { id: "good-intro", label: "AI για το Καλό", group: "good" },
  { id: creativeSections[0].id, label: "Δημιουργικότητα στην Εκπαίδευση", group: "creative" },
];

const pages = [
  { id: "trust-intro", label: "Το κοινωνικό ζήτημα", group: "trust" },
  { id: "trust-causes", label: "Οι πηγές της προκατάληψης", group: "trust" },
  { id: "trust-response", label: "Χτίζοντας εμπιστοσύνη", group: "trust" },
  { id: "trust-conclusion", label: "Το συμπέρασμα", group: "trust" },
  { id: "good-intro", label: "AI για το Καλό", group: "good" },
  ...goodSections.map((page) => ({ id: page.id, label: page.title, group: "good" })),
  ...creativeSections.map((page) => ({ id: page.id, label: page.title, group: "creative" })),
];

function Orbit({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`orbit ${compact ? "orbit-compact" : ""}`} aria-hidden="true">
      <div className="orbit-ring orbit-ring-outer">
        <span />
      </div>
      <div className="orbit-ring orbit-ring-middle">
        <span />
      </div>
      <div className="orbit-ring orbit-ring-inner" />
      <div className="orbit-core">AI</div>
      <span className="orbit-word orbit-word-one">άνθρωπος</span>
      <span className="orbit-word orbit-word-two">αντίληψη</span>
      <span className="orbit-word orbit-word-three">εμπιστοσύνη</span>
    </div>
  );
}

function DataField() {
  return (
    <div className="data-field" aria-hidden="true">
      <div className="data-axis data-axis-horizontal" />
      <div className="data-axis data-axis-vertical" />
      <div className="data-stream">
        {Array.from({ length: 7 }).map((_, index) => (
          <i key={index} />
        ))}
      </div>
      <div className="data-node node-a">
        <span>CARE</span>
      </div>
      <div className="data-node node-b">
        <span>ACCESS</span>
      </div>
      <div className="data-node node-c">
        <span>IMPACT</span>
      </div>
      <div className="data-pulse" />
    </div>
  );
}

function IdeaGrid() {
  return (
    <div className="idea-grid" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, index) => (
        <i key={index} style={{ "--cell": index } as React.CSSProperties}>
          {index === 5 && <span>IDEA</span>}
        </i>
      ))}
      <div className="idea-cursor" />
    </div>
  );
}

function HealthFigure({ kind }: { kind: "microscope" | "care" }) {
  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    event.currentTarget.style.setProperty("--health-x", `${x * 8}px`);
    event.currentTarget.style.setProperty("--health-y", `${y * 6}px`);
  };

  const resetPointer = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--health-x", "0px");
    event.currentTarget.style.setProperty("--health-y", "0px");
  };

  return (
    <figure
      className={`health-figure health-figure-${kind}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-label={
        kind === "microscope"
          ? "Ισομετρικό μικροσκόπιο που εστιάζει σε διαγνωστικό δείγμα"
          : "Δίκτυο συνεχούς φροντίδας που συνδέει ασθενή, wearable και κλινική παρακολούθηση"
      }
    >
      <svg viewBox="0 0 420 280" aria-hidden="true">
        {kind === "microscope" ? (
          <>
            <g className="health-plane health-plane-back">
              <path d="m55 221 151-78 156 37-153 79Z" />
              <path d="m91 219 116-60 120 28-119 62Z" />
              <path d="m137 159 82-43 78 19-82 43Z" />
              <path d="m158 151 61-31 57 13-61 32Z" />
              <path d="M107 216c-22-84 20-143 91-157" />
              <path d="M131 219c-18-68 11-116 68-131" />
            </g>
            <g className="health-plane health-plane-front">
              <path d="m185 58 52-27 39 9-52 27Z" />
              <path d="m224 67 52-27-2 25-51 27Z" />
              <path d="m223 92 43 10-47 64-40-10Z" />
              <path d="m219 166 23 6-13 18-23-5Z" />
              <path d="m187 137 31 7-14 8-31-7Z" />
              <path d="m199 201 22-11 23 5-22 12Z" />
              <path d="m210 195 1-26" />
              <ellipse cx="211" cy="169" rx="17" ry="8" />
            </g>
          </>
        ) : (
          <>
            <g className="health-plane health-plane-back">
              <path d="M66 190 205 118l151 36-143 74Z" />
              <path d="M111 188 205 140l103 24-97 50Z" />
              <path d="M111 188c34-18 54-28 94-48M211 214c38-20 61-32 97-50" />
              <path d="M121 145c45-41 104-57 166-31M145 215c52 28 112 26 164-4" />
            </g>
            <g className="health-plane health-plane-front">
              <ellipse cx="109" cy="188" rx="39" ry="19" />
              <ellipse cx="109" cy="188" rx="24" ry="11" />
              <path d="M96 188h9l6-9 8 18 7-9h9" />
              <ellipse cx="205" cy="139" rx="45" ry="22" />
              <circle cx="205" cy="130" r="8" />
              <path d="M187 151c7-17 29-17 36 0" />
              <ellipse cx="309" cy="164" rx="40" ry="19" />
              <path d="m286 164 23-12 24 6-24 12Z" />
              <path d="m309 170 1 17M298 191h24" />
              <path d="M148 171c17-8 24-16 39-23M245 146c18 4 27 8 38 12" />
            </g>
          </>
        )}
      </svg>
    </figure>
  );
}

function CodeLaptop() {
  const codeLines = [
    "M156 133h76",
    "M156 151h128",
    "M174 169h91",
    "M174 187h139",
    "M156 205h104",
    "M174 223h68",
  ];

  return (
    <figure
      className="code-laptop"
      aria-label="Ισομετρικό laptop που αιωρείται ενώ γραμμές κώδικα γράφονται και ανανεώνονται στην οθόνη"
    >
      <svg className="code-laptop-svg" viewBox="0 0 520 420" aria-hidden="true">
        <g className="laptop-shadow">
          <ellipse cx="275" cy="352" rx="154" ry="28" />
          <ellipse cx="275" cy="352" rx="108" ry="17" />
        </g>
        <g className="laptop-shell">
          <path d="m102 70 293 35-1 190-292-35Z" />
          <path d="m126 98 244 29-1 140-243-29Z" />
          <path d="m102 260 292 35 66 58-306-37Z" />
          <path d="m154 316 306 37-47 25-309-38Z" />
          <path d="m196 302 112 13 22 19-116-14Z" />
          <path d="m124 281 261 31M148 298l263 32" />
        </g>
        <g className="code-screen">
          {codeLines.map((path, index) => (
            <path
              key={path}
              className="code-line"
              d={path}
              style={{ "--code-line": index } as React.CSSProperties}
            />
          ))}
          <path className="code-cursor" d="M252 223h12" />
        </g>
      </svg>
    </figure>
  );
}

function AidSatelliteFigure() {
  return (
    <figure
      className="aid-satellite-figure"
      aria-label="Δορυφόρος σαρώνει ισομετρικό ανάγλυφο και εντοπίζει διαδοχικά περιοχές ανάγκης"
    >
      <svg viewBox="0 0 520 320" aria-hidden="true">
        <g className="aid-terrain">
          <path d="m58 231 190-98 215 51-194 101Z" />
          <path d="m102 230 148-76 168 39-151 79Z" />
          <path d="m153 225 99-51 113 27-102 53Z" />
          <path d="M86 247c73-20 107 18 172-8 68-27 104 4 170-18" />
          <path d="M126 260c58-19 91 8 137-11 52-21 85-3 128-16" />
        </g>
        <g className="aid-satellite">
          <path d="m205 62 52-27 48 12-53 27Z" />
          <path d="m205 62 47 12 53-27-1 38-52 27-47-12Z" />
          <path d="m187 68-92-22-34 18 93 22Z" />
          <path d="m322 101 92 22 35-18-93-22Z" />
          <path d="m95 46-1 37M124 53l-1 37M153 60l-1 36" />
          <path d="m356 83-1 37M385 90l-1 37M414 97l-1 36" />
          <path d="m252 112 1 31M241 149h24" />
        </g>
        <g className="aid-scan">
          <path d="m244 143-74 94 151 35 68-97Z" />
          <path className="aid-scan-line" d="m190 211 151 36" />
        </g>
        <g className="aid-targets">
          <g className="aid-target aid-target-one">
            <ellipse cx="183" cy="229" rx="22" ry="11" />
            <ellipse cx="183" cy="229" rx="9" ry="4" />
          </g>
          <g className="aid-target aid-target-two">
            <ellipse cx="276" cy="241" rx="22" ry="11" />
            <ellipse cx="276" cy="241" rx="9" ry="4" />
          </g>
          <g className="aid-target aid-target-three">
            <ellipse cx="350" cy="215" rx="22" ry="11" />
            <ellipse cx="350" cy="215" rx="9" ry="4" />
          </g>
        </g>
      </svg>
    </figure>
  );
}

const landscapeNames: Record<string, string> = {
  "creative-review": "Αρχείο υπό διαμόρφωση",
  "creative-method": "Διαδρομή της έρευνας",
  "creative-results": "Ανάγλυφο αντιθέσεων",
  "creative-discussion": "Πεδίο δημιουργικής τριβής",
  "creative-conclusion": "Συγκλίνουσες τροχιές",
};

function LandscapeDrawing({ id }: { id: string }) {
  if (id === "creative-review") {
    return (
      <>
        <g className="landscape-plane landscape-plane-back">
          <path d="M138 163 367 45 738 132 507 250Z" />
          <path d="m197 164 181-93 298 70-184 94Z" />
          <path d="m267 164 123-63 218 51-126 65Z" />
        </g>
        <g className="landscape-plane landscape-plane-front">
          <path d="m305 137 112-58 142 33-114 59Z" />
          <path d="m305 137 140 34 114-59" />
          <path d="m445 171 1 38 114-59-1-38M445 209l-140-34v-38" />
          <circle cx="445" cy="171" r="7" />
        </g>
      </>
    );
  }

  if (id === "creative-method") {
    return (
      <>
        <g className="landscape-plane landscape-plane-back">
          <path d="M126 222c118-12 128-123 247-112 122 12 144 101 283 82 61-8 93-42 120-83" />
          <path d="M126 242c126-12 140-107 247-97 115 11 149 92 283 75 65-8 104-39 130-79" />
        </g>
        <g className="landscape-plane landscape-plane-front">
          <path d="m216 176 51-26 52 13-51 27Z" />
          <path d="m392 124 51-26 52 13-51 27Z" />
          <path d="m578 178 51-26 52 13-51 27Z" />
          <circle cx="268" cy="170" r="8" />
          <circle cx="444" cy="118" r="8" />
          <circle cx="630" cy="172" r="8" />
        </g>
      </>
    );
  }

  if (id === "creative-results") {
    return (
      <>
        <g className="landscape-plane landscape-plane-back">
          <path d="M105 212c76-10 104-86 181-91 88-5 105 84 190 81 81-2 99-99 185-102 77-2 104 57 145 80" />
          <path d="M133 225c65-14 94-72 158-76 78-4 105 75 181 72 75-2 101-91 181-93 61-2 92 42 126 66" />
          <path d="M178 232c50-19 67-51 118-55 68-4 103 64 174 62 69-2 103-80 175-82 46-1 73 28 98 48" />
          <path d="M139 81c10-17 31-19 44-6 8-24 40-28 55-8 18-9 43 2 44 22H139c-11 0-11-8 0-8Z" />
          <path d="M647 62c9-14 27-16 38-5 7-20 34-23 47-7 16-7 36 2 38 19H647c-9 0-9-7 0-7Z" />
        </g>
        <g className="landscape-plane landscape-plane-front">
          <path d="M302 195c78 15 168 10 284-31l-39 49c-91 35-170 39-232 13Z" />
          <path d="M315 226c74 6 153-4 232-38M337 198c65 8 135 0 216-28" />
          <path d="M449 186V72" />
          <path d="m449 80-91 91 91 9Z" />
          <path d="m457 84 88 72-88 25Z" />
          <path d="m377 188 31-21 64 9 25 17" />
          <path d="m402 188 1-18M480 190v-11" />
          <path d="m449 72 11-10M449 72l-9-8" />
        </g>
      </>
    );
  }

  if (id === "creative-discussion") {
    return (
      <>
        <g className="landscape-plane landscape-plane-back">
          <path d="m201 247 250-129 247 58-251 130Z" />
          <path d="m247 246 204-105 201 47-205 106Z" />

          <path d="m250 147 60-31 60 14-60 31Z" />
          <path d="m250 147 60 14 60-31v91l-60 31-60-14Z" />
          <path d="m310 161v91" />
          <path d="m265 169 45 11 45-24M265 190l45 11 45-24M265 211l45 11 45-24" />
          <path d="m281 138 29-15 29 7-29 15Z" />
          <path d="m310 123v-18" />

          <path d="m391 85 65-34 65 16-65 33Z" />
          <path d="m391 85 65 15 65-33v141l-65 34-65-16Z" />
          <path d="m456 100v142" />
          <path d="m407 111 49 12 49-25M407 139l49 12 49-25M407 167l49 12 49-25M407 195l49 12 49-25" />
          <path d="m421 69 35-18 35 8-35 18Z" />
          <path d="m456 51V25M447 31h18" />

          <path d="m548 126 59-30 59 14-59 31Z" />
          <path d="m548 126 59 15 59-31v106l-59 30-59-14Z" />
          <path d="m607 141v105" />
          <path d="m563 151 44 11 44-23M563 176l44 11 44-23M563 201l44 11 44-23" />
          <path d="m580 110 27-14 27 6-27 15Z" />
          <path d="m607 96V76" />
        </g>
        <g className="landscape-plane landscape-plane-front">
          <path d="M310 18c-26 29 25 48 0 76-24 27 24 46 0 74-23 27 23 48 0 79" />
          <path d="M456 10c-29 31 28 52 0 84-27 31 27 52 0 83-26 30 25 53 0 84" />
          <path d="M607 20c-25 27 24 46 0 73-23 27 23 46 0 73-22 26 22 46 0 74" />
        </g>
      </>
    );
  }

  return (
    <>
      <g className="landscape-plane landscape-plane-back">
        <path d="M105 101c134 0 177 106 301 106 120 0 164-104 288-104 46 0 78 15 110 39" />
        <path d="M105 239c134 0 177-106 301-106 120 0 164 104 288 104 46 0 78-15 110-39" />
      </g>
      <g className="landscape-plane landscape-plane-front">
        <path d="M105 101c158 0 190 69 301 69 110 0 150-67 288-67 46 0 78 15 110 39" />
        <path d="M105 239c158 0 190-69 301-69 110 0 150 67 288 67 46 0 78-15 110-39" />
        <circle cx="406" cy="170" r="12" />
        <circle cx="694" cy="170" r="8" />
      </g>
    </>
  );
}

function CreativeLandscape({ page }: { page: ContentPage }) {
  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    event.currentTarget.style.setProperty("--landscape-x", `${x * 10}px`);
    event.currentTarget.style.setProperty("--landscape-y", `${y * 7}px`);
  };

  const resetPointer = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--landscape-x", "0px");
    event.currentTarget.style.setProperty("--landscape-y", "0px");
  };

  return (
    <figure
      className={`creative-landscape ${page.id}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-label={`${landscapeNames[page.id]}. ${page.points.map((point) => point.title).join(", ")}.`}
    >
      <svg className="landscape-drawing" viewBox="0 0 900 300" aria-hidden="true">
        <LandscapeDrawing id={page.id} />
      </svg>
      <ol className="landscape-notes">
        {page.points.map((point) => (
          <li key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.text}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Heading({ title, lead }: { title: React.ReactNode; lead?: string }) {
  return (
    <header className="section-heading heading-clean">
      <div className="section-kicker section-placeholder" aria-hidden="true" />
      <h2>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}

function DetailPage({
  page,
  index,
  setRef,
  educationProgress = 0,
  povertyProgress = 0,
}: {
  page: ContentPage;
  index: number;
  setRef: (index: number, node: HTMLElement | null) => void;
  educationProgress?: number;
  povertyProgress?: number;
}) {
  const isGoodPage = page.id.startsWith("good-");
  const goodKind = page.id.replace("good-", "");
  const hasIdeaGrid = page.id === "creative-intro";
  const hasCreativeLandscape = page.id.startsWith("creative-") && page.points.length === 3;
  const hidesTitleLead = page.id === "creative-review" || page.id === "creative-results";

  if (goodKind === "education") {
    return (
      <section id={page.id} ref={(node) => setRef(index, node)} className="education-scroll">
        <div className="education-sticky">
          <div className="section-inner education-inner">
            <div className="education-timeline">
              <div className="education-line" aria-hidden="true">
                <span style={{ height: `${educationProgress * 100}%` }} />
              </div>
              {page.points.map((point, pointIndex) => (
                <article
                  key={point.title}
                  className={educationProgress >= pointIndex * 0.21 + 0.06 ? "revealed" : ""}
                >
                  <i />
                  <div>
                    <h4>{point.title}</h4>
                    <p>{point.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="good-topic-copy education-copy">
              <h2>{page.title}</h2>
              <p>{page.lead}</p>
            </div>
            <div className="good-topic-footer education-footer">
              <span>{page.source}</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (goodKind === "poverty") {
    return (
      <section
        id={page.id}
        ref={(node) => setRef(index, node)}
        className="poverty-scroll good-topic good-layout-poverty"
      >
        <div className="poverty-sticky">
          <div className="section-inner good-topic-inner poverty-inner">
            <div className="good-point-flow poverty-timeline">
              <div className="poverty-progress-line" aria-hidden="true">
                <span style={{ height: `${povertyProgress * 100}%` }} />
              </div>
              {page.points.map((point, pointIndex) => (
                <article
                  key={point.title}
                  className={povertyProgress >= pointIndex * 0.21 + 0.07 ? "revealed" : ""}
                >
                  <i />
                  <div>
                    <h4>{point.title}</h4>
                    <p>{point.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="good-topic-copy">
              <h2>{page.title}</h2>
              <p>{page.lead}</p>
            </div>
            <div className="good-topic-footer poverty-footer">
              <span>{page.source}</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (goodKind === "health") {
    return (
      <section
        id={page.id}
        ref={(node) => setRef(index, node)}
        className="story-section good-topic good-topic-health"
      >
        <div className="section-inner health-inner">
          <header className="health-title">
            <h2>{page.title}</h2>
          </header>
          <div className="health-microscope">
            <HealthFigure kind="microscope" />
          </div>
          <div className="health-care">
            <HealthFigure kind="care" />
          </div>
          <div className="health-content">
            <p className="health-lead">{page.lead}</p>
            <div className="health-points">
              {page.points.map((point, pointIndex) => (
                <article key={point.title}>
                  <span>{String(pointIndex + 1).padStart(2, "0")}</span>
                  <div>
                    <h4>{point.title}</h4>
                    <p>{point.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <span className="health-source">{page.source}</span>
          </div>
        </div>
      </section>
    );
  }

  if (isGoodPage) {
    const layoutClass =
      goodKind === "environment" ? "centered-good-topic" : `good-layout-${goodKind}`;
    return (
      <section
        id={page.id}
        ref={(node) => setRef(index, node)}
        className={`story-section good-topic good-topic-${goodKind} ${layoutClass}`}
      >
        <div
          className={`section-inner good-topic-inner ${goodKind === "environment" ? "centered-good-inner" : ""}`}
        >
          <div className="good-topic-copy">
            <h2>{page.title}</h2>
            <p>{page.lead}</p>
          </div>
          {goodKind === "aid" && <AidSatelliteFigure />}
          <div className="good-point-flow">
            {page.points.map((point, pointIndex) => (
              <article key={point.title}>
                <i>{goodKind === "transport" ? String(pointIndex + 1).padStart(2, "0") : null}</i>
                <div>
                  <h4>{point.title}</h4>
                  <p>{point.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="good-topic-footer">
            <span>{page.source}</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={page.id}
      ref={(node) => setRef(index, node)}
      className={`story-section detail-page ${hasIdeaGrid ? "creative-intro-page" : ""}`}
    >
      {hasIdeaGrid && (
        <div className="detail-art">
          <IdeaGrid />
        </div>
      )}
      <div className="section-inner">
        <Heading title={page.title} lead={hidesTitleLead ? undefined : page.lead} />
        {hasCreativeLandscape ? (
          <CreativeLandscape page={page} />
        ) : (
          <div className={`detail-grid detail-grid-${page.points.length}`}>
            {page.points.map((point) => (
              <article key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
          </div>
        )}
        <div className="detail-bottom source-only">
          <span>{page.source}</span>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState(0);
  const [responseProgress, setResponseProgress] = useState(0);
  const [educationProgress, setEducationProgress] = useState(0);
  const [povertyProgress, setPovertyProgress] = useState(0);
  const sections = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!current) return;
        const index = pages.findIndex((page) => page.id === current.target.id);
        if (index >= 0) setActivePage(index);
      },
      { threshold: [0.25, 0.5, 0.7], rootMargin: "-12% 0px -28%" },
    );
    sections.current.forEach((section) => section && observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => {
      const section = document.getElementById("trust-response");
      if (section) {
        const available = section.offsetHeight - window.innerHeight;
        const passed = window.scrollY - section.offsetTop;
        setResponseProgress(Math.max(0, Math.min(1, passed / Math.max(1, available))));
      }
      const education = document.getElementById("good-education");
      if (education) {
        const available = education.offsetHeight - window.innerHeight;
        const passed = window.scrollY - education.offsetTop;
        setEducationProgress(Math.max(0, Math.min(1, passed / Math.max(1, available))));
      }
      const poverty = document.getElementById("good-poverty");
      if (poverty) {
        const available = poverty.offsetHeight - window.innerHeight;
        const passed = window.scrollY - poverty.offsetTop;
        setPovertyProgress(Math.max(0, Math.min(1, passed / Math.max(1, available))));
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
    };
  }, []);

  const setSectionRef = (index: number, node: HTMLElement | null) => {
    sections.current[index] = node;
  };
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const activeGroup = pages[activePage]?.group ?? "trust";

  const responseSteps = [
    {
      title: "Εκπαίδευση & ψηφιακός αλφαβητισμός",
      text: "Κατανοούμε ότι η ΤΝ είναι εργαλείο και όχι συνειδητή μηχανή. Η γνώση αντικαθιστά τον αόριστο φόβο.",
      tag: "Κατανόηση",
    },
    {
      title: "Εξηγήσιμη Τεχνητή Νοημοσύνη",
      text: "Τα συστήματα δείχνουν με απλό τρόπο πώς έφτασαν σε ένα αποτέλεσμα, ώστε ο άνθρωπος να μπορεί να το ελέγξει.",
      tag: "Εξήγηση",
    },
    {
      title: "Σταδιακή εξοικείωση & συνεργασία",
      text: "Η ΤΝ παρουσιάζεται ως co-pilot που ενισχύει την ανθρώπινη κρίση — όχι ως ο αντικαταστάτης της.",
      tag: "Συνεργασία",
    },
    {
      title: "Ηθική & διαφάνεια",
      text: "Οι οργανισμοί εξηγούν ανοιχτά πώς χρησιμοποιούν δεδομένα, ποιος έχει ευθύνη και ποια είναι τα όρια.",
      tag: "Λογοδοσία",
    },
  ];

  return (
    <main>
      <nav className="topbar expanded-nav" aria-label="Κύρια πλοήγηση παρουσίασης">
        <button
          className="brand"
          onClick={() => goTo("trust-intro")}
          aria-label="Επιστροφή στην αρχή"
        >
          <img className="partner-logo" src="/assets/6ff9b.svg" alt="AHHH logo" />
          <span>AI 4 GOOD</span>
        </button>
        <div className="tabs" role="tablist" aria-label="Θεματικές ενότητες">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={activeGroup === item.group ? "tab active" : "tab"}
              role="tab"
              aria-selected={activeGroup === item.group}
              onClick={() => goTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <aside
        className="progress-rail text-rail"
        aria-label={`Σελίδα ${activePage + 1} από ${pages.length}: ${pages[activePage].label}`}
      >
        <span className="rail-current rail-current-number" aria-hidden="true">
          {String(activePage + 1).padStart(2, "0")}
        </span>
        <div className="rail-lines" aria-hidden="true">
          {pages.map((page, index) => (
            <button
              key={page.id}
              className={activePage === index ? "rail-line active" : "rail-line"}
              onClick={() => goTo(page.id)}
              tabIndex={-1}
            />
          ))}
        </div>
      </aside>

      <section
        id="trust-intro"
        ref={(node) => setSectionRef(0, node)}
        className="story-section trust-page"
      >
        <div className="ambient-grid" />
        <div className="section-inner">
          <Heading
            title={
              <>
                Ο φόβος δεν είναι
                <br />
                <em>τεχνικό πρόβλημα.</em>
              </>
            }
            lead="Η προκατάληψη απέναντι στην ΤΝ δεν ξεκινά από την ίδια την τεχνολογία. Ξεκινά από τον τρόπο που την αντιλαμβανόμαστε, την ερμηνεύουμε και — συχνά — τη φοβόμαστε."
          />
          <div className="intro-stage">
            <Orbit />
            <div className="intro-statements">
              <article>
                <span className="statement-label">Το άγνωστο</span>
                <h3>Καχυποψία πριν από την κατανόηση.</h3>
                <p>
                  Όταν ένα σύστημα μοιάζει αδιαφανές, η πρώτη ανθρώπινη αντίδραση είναι συχνά ο
                  φόβος ή η πλήρης απόρριψή του.
                </p>
              </article>
              <article>
                <span className="statement-label">Η συνέπεια</span>
                <h3>Η δυσπιστία σταματά την ωφέλιμη χρήση.</h3>
                <p>
                  Μια αρνητική στάση μπορεί να εμποδίσει εφαρμογές που θα υποστήριζαν την υγεία, την
                  εκπαίδευση και την καθημερινή ζωή.
                </p>
              </article>
              <div className="source-note">
                Harvard Business Review · “Algorithm Aversion” · 2020
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="trust-causes"
        ref={(node) => setSectionRef(1, node)}
        className="story-section trust-page"
      >
        <div className="section-inner">
          <Heading
            title={
              <>
                Τέσσερις αιτίες.
                <br />
                <em>Μία κοινή δυσπιστία.</em>
              </>
            }
            lead="Οι αντιδράσεις συνδέονται με την ανοχή μας στο λάθος, την ανάγκη ελέγχου, τη δημόσια αφήγηση και το κενό κατανόησης."
          />
          <div className="cause-matrix">
            {[
              [
                "Αποστροφή προς τους αλγορίθμους",
                "Algorithm aversion",
                "Συγχωρούμε ένα ανθρώπινο λάθος, αλλά ένα μόνο λάθος της μηχανής μπορεί να μηδενίσει την εμπιστοσύνη μας.",
              ],
              [
                "Φόβος αντικατάστασης",
                "Loss of control",
                "Η ανησυχία ότι δεξιότητες και θέσεις εργασίας θα γίνουν περιττές μετατρέπει το εργαλείο σε απειλή.",
              ],
              [
                "Παραπληροφόρηση & ΜΜΕ",
                "Public narrative",
                "Υπερβολές και καταστροφικά σενάρια ενισχύουν τον μύθο μιας αυτόνομης, «κακής» τεχνολογίας.",
              ],
              [
                "Το «μαύρο κουτί»",
                "Understanding gap",
                "Όταν δεν γνωρίζουμε πώς προκύπτει μια απόφαση, δυσκολευόμαστε να την αξιολογήσουμε και να την εμπιστευτούμε.",
              ],
            ].map(([title, term, text]) => (
              <article key={title} className="cause-panel">
                <span>{term}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="source-note wide-source">
            Dietvorst, Simmons &amp; Massey · Journal of Experimental Psychology · 2015
          </div>
        </div>
      </section>

      <section
        id="trust-response"
        ref={(node) => setSectionRef(2, node)}
        className="response-scroll"
      >
        <div className="response-sticky">
          <div className="section-inner">
            <Heading
              title={
                <>
                  Η εμπιστοσύνη
                  <br />
                  <em>σχεδιάζεται.</em>
                </>
              }
              lead="Η εμπιστοσύνη δεν ζητείται από τον χρήστη· κερδίζεται με γνώση, ορατές εξηγήσεις και συνεχή ανθρώπινη παρουσία."
            />
            <div className="response-path staged-path">
              <div className="path-line" aria-hidden="true">
                <span style={{ width: `${responseProgress * 100}%` }} />
              </div>
              {responseSteps.map((step, index) => (
                <article
                  key={step.title}
                  className={responseProgress >= index * 0.2 + 0.08 ? "revealed" : ""}
                >
                  <i />
                  <span>{step.tag}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
            <div className="source-note wide-source">
              European Commission · Ethics Guidelines for Trustworthy AI · 2019
            </div>
          </div>
        </div>
      </section>

      <section
        id="trust-conclusion"
        ref={(node) => setSectionRef(3, node)}
        className="story-section trust-page conclusion-page"
      >
        <div className="section-inner conclusion-inner">
          <div className="conclusion-copy">
            <div className="section-placeholder conclusion-placeholder" aria-hidden="true" />
            <h2>
              Κάθε τεχνολογική αλλαγή
              <br />
              συναντά πρώτα <em>αντίσταση.</em>
            </h2>
            <p>
              Η προκατάληψη απέναντι στην ΤΝ είναι ανθρώπινη και αναμενόμενη. Δεν ξεπερνιέται
              αγνοώντας τον φόβο, αλλά μετατρέποντάς τον σε κατανόηση, συμμετοχή και έλεγχο.
            </p>
          </div>
          <CodeLaptop />
        </div>
      </section>

      <section
        id="good-intro"
        ref={(node) => setSectionRef(4, node)}
        className="story-section good-intro-page"
      >
        <div className="section-inner">
          <Heading
            title={
              <>
                Νοημοσύνη με
                <br />
                <em>κοινωνικό σκοπό.</em>
              </>
            }
            lead="Η ΤΝ αποκτά αξία όταν διευρύνει την ανθρώπινη δυνατότητα: προβλέπει νωρίτερα, κάνει υπηρεσίες προσβάσιμες και κατευθύνει πόρους εκεί όπου χρειάζονται."
          />
          <div className="good-intro-layout">
            <DataField />
            <div className="good-manifesto">
              <p>Όχι τεχνολογία για την τεχνολογία.</p>
              <h3>Σχεδιάζουμε συστήματα που ενισχύουν τον άνθρωπο και δεν αφήνουν κανέναν πίσω.</h3>
              <div>
                <span>Ασφάλεια</span>
                <span>Ιδιωτικότητα</span>
                <span>Ισότιμη πρόσβαση</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {goodSections.map((page, index) => (
        <DetailPage
          key={page.id}
          page={page}
          index={index + 5}
          setRef={setSectionRef}
          educationProgress={educationProgress}
          povertyProgress={povertyProgress}
        />
      ))}
      {creativeSections.map((page, index) => (
        <DetailPage
          key={page.id}
          page={page}
          index={index + 5 + goodSections.length}
          setRef={setSectionRef}
        />
      ))}

      <footer className="university-footer">
        <div className="university-footer-inner">
          <div className="footer-heading">
            <div className="footer-institution">
              <img src="/assets/6ff9b.svg" alt="" />
              <span>Δημοκρίτειο Πανεπιστήμιο Θράκης</span>
            </div>
            <div>
              <h2>
                Εργασία εξαμήνου
                <br />
                <em>Ψηφιακές δεξιότητες</em>
              </h2>
            </div>
          </div>

          <div className="contributors" aria-label="Συντελεστές εργασίας">
            {[
              {
                name: "Ιωάννης Μίρογλου",
                email: "ioanmiro@cs.duth.gr",
                aem: "260098",
              },
              {
                name: "Μιχάλης Δενεκές",
                email: "athadene@cs.duth.gr",
                aem: "260223",
                report: "/assets/md-report.pdf",
                reportName: "MD-report.pdf",
              },
              {
                name: "Γιάννης Ελευθεριάδης",
                email: "ioanelef3@cs.duth.gr",
                aem: "206154",
                report: "/assets/ge-report.pdf",
                reportName: "GE-report.pdf",
              },
              {
                name: "Βαγγέλης Ντάφος",
                email: "evanntaf3@cs.duth.gr",
                aem: "250089",
              },
            ].map((contributor) => (
              <article key={contributor.aem} className="contributor">
                <h3>{contributor.name}</h3>
                <a href={`mailto:${contributor.email}`}>{contributor.email}</a>
                {contributor.report && (
                  <a
                    className="contributor-report"
                    href={contributor.report}
                    download={contributor.reportName}
                  >
                    Λήψη Report
                  </a>
                )}
                <div className="contributor-aem">
                  <span>ΑΕΜ</span>
                  <strong>{contributor.aem}</strong>
                </div>
              </article>
            ))}
          </div>

          <div className="footer-signoff">
            <span>AI 4 GOOD</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
