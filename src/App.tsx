import { useEffect, useRef, useState } from 'react'

type ContentPage = {
  id: string
  title: string
  accent: string
  lead: string
  points: { title: string; text: string }[]
  highlight?: string
  source: string
}

const goodSections: ContentPage[] = [
  {
    id: 'good-health',
    title: 'Ιατρική και Υγεία',
    accent: 'Από την έγκαιρη ένδειξη στην εξατομικευμένη φροντίδα.',
    lead: 'Η ΤΝ λειτουργεί ως δεύτερο ζευγάρι ματιών για τον γιατρό — αναλύει περισσότερα δεδομένα, χωρίς να αντικαθιστά την κλινική κρίση.',
    points: [
      { title: 'Ιατρική απεικόνιση', text: 'Εντοπίζει μοτίβα σε ακτινογραφίες, αξονικές και μαγνητικές που μπορεί να διαφύγουν από το ανθρώπινο μάτι.' },
      { title: 'Νέα φάρμακα', text: 'Επιταχύνει την αναζήτηση δραστικών ουσιών και περιορίζει χρόνο και κόστος ανάπτυξης.' },
      { title: 'Συνεχής φροντίδα', text: 'Wearables, τηλεϊατρική και ψηφιακοί βοηθοί φέρνουν την παρακολούθηση στην καθημερινότητα.' },
      { title: 'Λιγότερη γραφειοκρατία', text: 'Μειώνει διοικητικό φόρτο, σφάλματα συνταγογράφησης και χρόνους αναμονής.' },
    ],
    highlight: 'Προϋπόθεση: ασφαλή δεδομένα και ισότιμη πρόσβαση για κάθε ασθενή.',
    source: 'WHO · Artificial Intelligence for Health',
  },
  {
    id: 'good-education',
    title: 'Εκπαίδευση χωρίς αποκλεισμούς',
    accent: 'Η ίδια τάξη. Διαφορετικές διαδρομές μάθησης.',
    lead: 'Το περιεχόμενο και ο ρυθμός μπορούν να προσαρμόζονται στις ανάγκες κάθε μαθητή, ενώ ο εκπαιδευτικός παραμένει ο βασικός παιδαγωγικός οδηγός.',
    points: [
      { title: 'Εξατομίκευση', text: 'Προσαρμοστικές πλατφόρμες μεταβάλλουν δυσκολία, ρυθμό και ασκήσεις με βάση την πρόοδο.' },
      { title: 'Προσβασιμότητα', text: 'Κείμενο σε ήχο, αυτόματοι υπότιτλοι και ζωντανή μετάφραση περιορίζουν γλωσσικά και αισθητηριακά εμπόδια.' },
      { title: 'Άμεση στήριξη', text: 'Βοηθοί διαθέσιμοι όλο το εικοσιτετράωρο απαντούν σε βασικές ερωτήσεις και οργανώνουν τη μελέτη.' },
      { title: 'Χρόνος για διδασκαλία', text: 'Η υποβοηθούμενη αξιολόγηση μειώνει επαναληπτικές εργασίες και επιστρέφει χρόνο στον εκπαιδευτικό.' },
    ],
    highlight: 'Η πρόκληση: ιδιωτικότητα, ψηφιακή ανισότητα και διατήρηση της αυτονομίας του μαθητή.',
    source: 'UNESCO · Guidance for Generative AI in Education · 2023',
  },
  {
    id: 'good-environment',
    title: 'Περιβάλλον και ανθεκτικότητα',
    accent: 'Να βλέπουμε την αλλαγή πριν γίνει κρίση.',
    lead: 'Δορυφορικά δεδομένα και προγνωστικά μοντέλα μετατρέπουν τεράστιες ροές πληροφορίας σε έγκαιρη προειδοποίηση και πιο αποδοτική χρήση φυσικών πόρων.',
    points: [
      { title: 'Έγκαιρη προειδοποίηση', text: 'Παρακολουθεί φυσικές καταστροφές, εκπομπές μεθανίου, βιοποικιλότητα και κλιματικές μεταβολές.' },
      { title: 'Έξυπνη γεωργία', text: 'Βελτιστοποιεί νερό, λίπασμα και φυτοπροστασία ανάλογα με τις πραγματικές ανάγκες κάθε καλλιέργειας.' },
      { title: 'Κυκλική οικονομία', text: 'Βελτιώνει τη διαλογή υλικών, μειώνει απόβλητα και ενισχύει την επαναχρησιμοποίηση.' },
      { title: 'Πυρκαγιές και ξηρασία', text: 'Χαρτογραφεί απώλειες μετά από πυρκαγιές και εντοπίζει περιοχές αυξημένου κινδύνου.' },
    ],
    highlight: 'Η πράσινη AI οφείλει να μετρά και να μειώνει το δικό της ενεργειακό αποτύπωμα.',
    source: 'UNEP · Google Sustainability · SESAME',
  },
  {
    id: 'good-aid',
    title: 'Ανθρωπιστική Βοήθεια',
    accent: 'Ταχύτερα δεδομένα. Ταχύτερη βοήθεια.',
    lead: 'Σε μια κρίση, ο χρόνος είναι κρίσιμος. Η ΤΝ συνδυάζει δορυφορικές εικόνες και δεδομένα πεδίου ώστε η υποστήριξη να φτάνει νωρίτερα στους ανθρώπους.',
    points: [
      { title: 'Εντοπισμός αναγκών', text: 'Η GiveDirectly χαρτογράφησε πληγείσες περιοχές και έστειλε οικονομική βοήθεια απευθείας σε κινητά.' },
      { title: 'Γρηγορότερη ανάλυση', text: 'Η Mercy Corps μείωσε στο μισό τον χρόνο σύνταξης εκθέσεων μετά από καταστροφές.' },
      { title: 'Υγεία προσφύγων', text: 'Εργαλεία εντοπίζουν ανάγκες εμβολιασμού και λειτουργούν ακόμη και offline σε παλαιότερες συσκευές.' },
      { title: 'Πρόληψη', text: 'Προβλέψεις πλημμυρών επιτρέπουν προειδοποιήσεις και προκαταβολική οικονομική υποστήριξη.' },
    ],
    highlight: 'Ο άνθρωπος παραμένει στο κέντρο: ιδιωτικότητα, έλεγχος και επιβεβαίωση κάθε κρίσιμης πληροφορίας.',
    source: 'GiveDirectly · Mercy Corps · IRC · UNHCR',
  },
  {
    id: 'good-poverty',
    title: 'Καταπολέμηση της Φτώχειας',
    accent: 'Μικρή τεχνολογία, μεγάλη εμβέλεια.',
    lead: 'Ελαφριά, εξειδικευμένα μοντέλα μπορούν να λειτουργήσουν σε απλά κινητά, με περιορισμένο δίκτυο και στις γλώσσες των κοινοτήτων που εξυπηρετούν.',
    points: [
      { title: 'Ενεργειακή φτώχεια', text: 'Στην Ελλάδα, νευρωνικά δίκτυα αναλύουν για πρώτη φορά το πρόβλημα με έμφαση στις ορεινές περιοχές.' },
      { title: 'Small AI', text: 'Μικρά μοντέλα προσφέρουν χρήσιμες υπηρεσίες χωρίς ακριβό εξοπλισμό ή μόνιμη σύνδεση.' },
      { title: 'AgriConnect', text: 'Αναλύσεις εδάφους φτάνουν στους αγρότες της Ινδίας στη μητρική τους γλώσσα, εκεί όπου λείπουν γεωπόνοι.' },
      { title: 'Βασικές υποδομές', text: 'Ηλεκτρισμός, δίκτυα και κυβερνοπροστασία είναι απαραίτητα για να μη διευρυνθεί το ψηφιακό χάσμα.' },
    ],
    highlight: 'Το 40% των θέσεων εργασίας παγκοσμίως ενδέχεται να μετασχηματιστεί ή να επηρεαστεί.',
    source: 'World Bank · IMF · Ελληνικό Μεσογειακό Πανεπιστήμιο',
  },
  {
    id: 'good-transport',
    title: 'Δημόσιες Συγκοινωνίες',
    accent: 'Προσβάσιμες, ασφαλείς και αποδοτικές μετακινήσεις.',
    lead: 'Chatbots, υπολογιστική όραση και προγνωστικά μοντέλα βελτιώνουν ήδη την εμπειρία του επιβάτη και τη λειτουργία των δικτύων.',
    points: [
      { title: 'Προσβασιμότητα', text: 'Νοηματική γλώσσα σε πραγματικό χρόνο και καθοδήγηση μέσω κάμερας υποστηρίζουν επιβάτες με αναπηρία.' },
      { title: 'Ασφάλεια', text: 'Συστήματα παρακολουθούν κόπωση οδηγών, τυφλά σημεία και μη εξουσιοδοτημένη είσοδο σε σήραγγες.' },
      { title: 'Έξυπνη ενέργεια', text: 'Η φόρτιση ηλεκτρικών λεωφορείων και ο αερισμός σταθμών προσαρμόζονται στην πραγματική ζήτηση.' },
      { title: 'Αποδεδειγμένο όφελος', text: 'Σε εφαρμογές Ισπανίας και Βαρκελώνης, το ενεργειακό κόστος μειώθηκε περίπου κατά ένα τέταρτο.' },
    ],
    highlight: 'Η επόμενη στάση απαιτεί GDPR, εξηγήσιμα μοντέλα και μικρότερη ενεργειακή κατανάλωση.',
    source: 'UITP · Artificial Intelligence in Public Transport · 2025',
  },
]

const creativeSections: ContentPage[] = [
  {
    id: 'creative-intro',
    title: 'Μια νέα παρουσία στην τάξη',
    accent: 'Από εργαλείο συνομιλίας σε μαθησιακό συνεργάτη.',
    lead: 'Το ChatGPT εισέρχεται στις σχολικές αίθουσες, στην εκπαίδευση εκπαιδευτικών και στα πανεπιστήμια — αλλάζοντας τον τρόπο που αντιλαμβανόμαστε μάθηση και αξιολόγηση.',
    points: [
      { title: 'Νέος ρόλος', text: 'Δεν λειτουργεί μόνο ως πηγή απαντήσεων, αλλά ως χώρος διαλόγου, διερεύνησης και δοκιμής ιδεών.' },
      { title: 'Νέα ερώτηση', text: 'Το ζητούμενο μετακινείται από το «τι γνωρίζει ο μαθητής;» στο «πώς σκέφτεται και τι δημιουργεί;».' },
    ],
    highlight: 'Η τεχνολογία αλλάζει γρήγορα· ο παιδαγωγικός σκοπός πρέπει να παραμένει σταθερός.',
    source: 'Liu et al. · 2023',
  },
  {
    id: 'creative-review',
    title: 'Τι μελετά η έρευνα',
    accent: 'Ένα πεδίο που αναπτύσσεται ταχύτερα από τα συμπεράσματά του.',
    lead: 'Η βιβλιογραφία για την παραγωγική ΤΝ αυξάνεται ραγδαία, όμως οι μελέτες που εξετάζουν ειδικά τη δημιουργικότητα παραμένουν περιορισμένες.',
    points: [
      { title: 'Εννοιολογικά πλαίσια', text: 'Ανασκοπήσεις επιχειρούν να ορίσουν τον ρόλο της ΤΝ στη δημιουργική διαδικασία.' },
      { title: 'Δημιουργικές δραστηριότητες', text: 'Chatbots χρησιμοποιούνται για ιδεασμό, αφήγηση και εναλλακτικές προσεγγίσεις ενός προβλήματος.' },
      { title: 'Μελέτες περίπτωσης', text: 'Πραγματικές τάξεις αποκαλύπτουν τόσο δυνατότητες όσο και κινδύνους εξάρτησης.' },
    ],
    highlight: 'Χρειαζόμαστε περισσότερα δεδομένα για το πότε η AI ενισχύει — και πότε περιορίζει — τη δημιουργικότητα.',
    source: 'Urmeneta & Roméro · 2025',
  },
  {
    id: 'creative-method',
    title: 'Πώς εξετάστηκε',
    accent: 'Η δημιουργικότητα ως διαδικασία, όχι ως τελικό προϊόν.',
    lead: 'Η ποιοτική έρευνα πραγματοποιήθηκε στην ανώτατη εκπαίδευση με εν ενεργεία και μελλοντικούς εκπαιδευτικούς.',
    points: [
      { title: 'Παραγωγή ιδεών', text: 'Οι συμμετέχοντες χρησιμοποίησαν το ChatGPT για αφετηρίες, εναλλακτικές και ανάπτυξη μιας αρχικής σκέψης.' },
      { title: 'Αφηγηματικά κείμενα', text: 'Δοκίμασαν διαφορετικές δομές και εξέλιξαν ιστορίες μέσα από επαναληπτικό διάλογο.' },
      { title: 'Σχεδιασμός μαθημάτων', text: 'Μετέτρεψαν ιδέες σε δραστηριότητες και παιδαγωγικά σενάρια για πραγματικές τάξεις.' },
    ],
    highlight: 'Η αξιολόγηση εστίασε στη συμμετοχή, την αναθεώρηση και την προσωπική συμβολή.',
    source: 'Ποιοτική ερευνητική προσέγγιση · Ανώτατη εκπαίδευση',
  },
  {
    id: 'creative-results',
    title: 'Μεικτά αποτελέσματα',
    accent: 'Περισσότερο περιεχόμενο δεν σημαίνει βαθύτερη μάθηση.',
    lead: 'Οι φοιτητές που χρησιμοποίησαν ChatGPT για τη σύνταξη δοκιμίου δεν παρουσίασαν απαραίτητα καλύτερη κατανόηση ή ικανότητα μεταφοράς της γνώσης.',
    points: [
      { title: 'Κατανόηση', text: 'Η ευκολότερη παραγωγή ενός κειμένου δεν εγγυάται ότι ο μαθητής κατανόησε το θέμα σε βάθος.' },
      { title: 'Μεταφορά γνώσης', text: 'Η έτοιμη απάντηση δεν βελτίωσε αυτόματα την εφαρμογή των εννοιών σε ένα νέο πλαίσιο.' },
      { title: 'Κρίσιμη διάκριση', text: 'Το αποτέλεσμα μπορεί να φαίνεται ολοκληρωμένο ενώ η μαθησιακή διαδικασία έχει παρακαμφθεί.' },
    ],
    highlight: 'Η παραγωγή περιεχομένου από AI δεν ισοδυναμεί από μόνη της με ουσιαστική μάθηση.',
    source: 'Wong & Qiu · 2026',
  },
  {
    id: 'creative-discussion',
    title: 'Η παιδαγωγική κάνει τη διαφορά',
    accent: 'Η δημιουργικότητα χρειάζεται τριβή.',
    lead: 'Η αξία του ChatGPT εξαρτάται κυρίως από το πώς εντάσσεται στη δραστηριότητα και όχι απλώς από το αν είναι διαθέσιμο.',
    points: [
      { title: 'Κίνδυνος εξάρτησης', text: 'Η υπερβολική προσκόλληση στις πρώτες προτάσεις της AI μπορεί να περιορίσει την προσωπική εξερεύνηση.' },
      { title: 'Δημιουργική προσπάθεια', text: 'Πειραματισμός, αποτυχία, αναθεώρηση και αντιμετώπιση δυσκολιών παραμένουν αναγκαία.' },
      { title: 'Ευάλωτοι αρχάριοι', text: 'Όσοι έχουν χαμηλότερη δημιουργική αυτοπεποίθηση είναι πιθανότερο να παραχωρήσουν τον έλεγχο στο εργαλείο.' },
    ],
    highlight: 'Η AI πρέπει να διευρύνει τις επιλογές, όχι να αποφασίζει ποια ιδέα αξίζει να ακολουθηθεί.',
    source: 'Krajcer et al. · 2026',
  },
  {
    id: 'creative-conclusion',
    title: 'Co-pilot της σκέψης',
    accent: 'Υποστήριξη, όχι υποκατάσταση.',
    lead: 'Το ChatGPT μπορεί να ενισχύσει τη δημιουργικότητα όταν ο μαθητής παραμένει ο δημιουργός και το εργαλείο λειτουργεί ως συνομιλητής.',
    points: [
      { title: 'Ενεργή συμμετοχή', text: 'Ο μαθητής ξεκινά με δικές του ερωτήσεις και διατηρεί την ευθύνη της κατεύθυνσης.' },
      { title: 'Κριτική αξιολόγηση', text: 'Ελέγχει απαντήσεις, πηγές, παραδοχές και πιθανές προκαταλήψεις.' },
      { title: 'Προσωπική συμβολή', text: 'Μετασχηματίζει το υλικό με δική του φωνή, εμπειρία και δημιουργική κρίση.' },
    ],
    highlight: 'Η καλύτερη χρήση της AI δεν αφαιρεί τη σκέψη· δημιουργεί περισσότερο χώρο γι’ αυτήν.',
    source: 'Κεντρικό μήνυμα · Δημιουργικότητα στην Εκπαίδευση',
  },
]

const navigation = [
  { id: 'trust-intro', label: 'Προκατάληψη στην Τεχνητή Νοημοσύνη', group: 'trust' },
  { id: 'good-intro', label: 'AI για το Καλό', group: 'good' },
  { id: creativeSections[0].id, label: 'Δημιουργικότητα στην Εκπαίδευση', group: 'creative' },
]

const pages = [
  { id: 'trust-intro', label: 'Το κοινωνικό ζήτημα', group: 'trust' },
  { id: 'trust-causes', label: 'Οι πηγές της προκατάληψης', group: 'trust' },
  { id: 'trust-response', label: 'Χτίζοντας εμπιστοσύνη', group: 'trust' },
  { id: 'trust-conclusion', label: 'Το συμπέρασμα', group: 'trust' },
  { id: 'good-intro', label: 'AI για το Καλό', group: 'good' },
  ...goodSections.map((page) => ({ id: page.id, label: page.title, group: 'good' })),
  ...creativeSections.map((page) => ({ id: page.id, label: page.title, group: 'creative' })),
]

function Orbit({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`orbit ${compact ? 'orbit-compact' : ''}`} aria-hidden="true">
      <div className="orbit-ring orbit-ring-outer"><span /></div>
      <div className="orbit-ring orbit-ring-middle"><span /></div>
      <div className="orbit-ring orbit-ring-inner" />
      <div className="orbit-core">AI</div>
      <span className="orbit-word orbit-word-one">άνθρωπος</span>
      <span className="orbit-word orbit-word-two">αντίληψη</span>
      <span className="orbit-word orbit-word-three">εμπιστοσύνη</span>
    </div>
  )
}

function DataField() {
  return (
    <div className="data-field" aria-hidden="true">
      <div className="data-axis data-axis-horizontal" />
      <div className="data-axis data-axis-vertical" />
      <div className="data-stream">
        {Array.from({ length: 7 }).map((_, index) => <i key={index} />)}
      </div>
      <div className="data-node node-a"><span>CARE</span></div>
      <div className="data-node node-b"><span>ACCESS</span></div>
      <div className="data-node node-c"><span>IMPACT</span></div>
      <div className="data-pulse" />
    </div>
  )
}

function IdeaGrid() {
  return (
    <div className="idea-grid" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, index) => (
        <i key={index} style={{ '--cell': index } as React.CSSProperties}>
          {index === 5 && <span>IDEA</span>}
        </i>
      ))}
      <div className="idea-cursor" />
    </div>
  )
}

function Heading({ title, lead }: { title: React.ReactNode; lead: string }) {
  return (
    <header className="section-heading heading-clean">
      <div className="section-kicker section-placeholder" aria-hidden="true" />
      <h2>{title}</h2>
      <p className="section-lead">{lead}</p>
    </header>
  )
}

function DetailPage({
  page,
  index,
  setRef,
  educationProgress = 0,
  povertyProgress = 0,
}: {
  page: ContentPage
  index: number
  setRef: (index: number, node: HTMLElement | null) => void
  educationProgress?: number
  povertyProgress?: number
}) {
  const isGoodPage = page.id.startsWith('good-')
  const goodKind = page.id.replace('good-', '')
  const hasIdeaGrid = page.id === 'creative-intro'

  if (goodKind === 'education') {
    return (
      <section id={page.id} ref={(node) => setRef(index, node)} className="education-scroll">
        <div className="education-sticky">
          <div className="section-inner education-inner">
            <div className="education-timeline">
              <div className="education-line" aria-hidden="true">
                <span style={{ height: `${educationProgress * 100}%` }} />
              </div>
              {page.points.map((point, pointIndex) => (
                <article key={point.title} className={educationProgress >= pointIndex * 0.21 + 0.06 ? 'revealed' : ''}>
                  <i />
                  <div><h4>{point.title}</h4><p>{point.text}</p></div>
                </article>
              ))}
            </div>
            <div className="good-topic-copy education-copy">
              <h2>{page.title}</h2>
              <h3>{page.accent}</h3>
              <p>{page.lead}</p>
            </div>
            <div className="good-topic-footer education-footer">
              <blockquote>{page.highlight}</blockquote>
              <span>{page.source}</span>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (goodKind === 'poverty') {
    return (
      <section id={page.id} ref={(node) => setRef(index, node)} className="poverty-scroll good-topic good-layout-poverty">
        <div className="poverty-sticky">
          <div className="section-inner good-topic-inner poverty-inner">
            <div className="good-point-flow poverty-timeline">
              <div className="poverty-progress-line" aria-hidden="true">
                <span style={{ height: `${povertyProgress * 100}%` }} />
              </div>
              {page.points.map((point, pointIndex) => (
                <article key={point.title} className={povertyProgress >= pointIndex * 0.21 + 0.07 ? 'revealed' : ''}>
                  <i />
                  <div><h4>{point.title}</h4><p>{point.text}</p></div>
                </article>
              ))}
            </div>
            <div className="good-topic-copy">
              <h2>{page.title}</h2>
              <h3>{page.accent}</h3>
              <p>{page.lead}</p>
            </div>
            <div className="good-topic-footer poverty-footer">
              <blockquote>{page.highlight}</blockquote>
              <span>{page.source}</span>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (isGoodPage) {
    const isHealth = goodKind === 'health'
    const layoutClass = isHealth
      ? ''
      : goodKind === 'environment'
        ? 'centered-good-topic'
        : `good-layout-${goodKind}`
    return (
      <section
        id={page.id}
        ref={(node) => setRef(index, node)}
        className={`story-section good-topic good-topic-${goodKind} ${layoutClass}`}
      >
        <div className={`section-inner good-topic-inner ${goodKind === 'environment' ? 'centered-good-inner' : ''}`}>
          <div className="good-topic-copy">
            <h2>{page.title}</h2>
            <h3>{page.accent}</h3>
            <p>{page.lead}</p>
          </div>
          <div className="good-point-flow">
            {page.points.map((point) => (
              <article key={point.title}>
                <i />
                <div><h4>{point.title}</h4><p>{point.text}</p></div>
              </article>
            ))}
          </div>
          <div className="good-topic-footer">
            <blockquote>{page.highlight}</blockquote>
            <span>{page.source}</span>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id={page.id} ref={(node) => setRef(index, node)} className={`story-section detail-page ${hasIdeaGrid ? 'creative-intro-page' : ''}`}>
      {hasIdeaGrid && <div className="detail-art"><IdeaGrid /></div>}
      <div className="section-inner">
        <Heading
          title={<>{page.title}<br /><em>{page.accent}</em></>}
          lead={page.lead}
        />
        <div className={`detail-grid detail-grid-${page.points.length}`}>
          {page.points.map((point) => (
            <article key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
        <div className="detail-bottom">
          <blockquote>{page.highlight}</blockquote>
          <span>{page.source}</span>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [activePage, setActivePage] = useState(0)
  const [responseProgress, setResponseProgress] = useState(0)
  const [educationProgress, setEducationProgress] = useState(0)
  const [povertyProgress, setPovertyProgress] = useState(0)
  const sections = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!current) return
        const index = pages.findIndex((page) => page.id === current.target.id)
        if (index >= 0) setActivePage(index)
      },
      { threshold: [0.25, 0.5, 0.7], rootMargin: '-12% 0px -28%' },
    )
    sections.current.forEach((section) => section && observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const update = () => {
      const section = document.getElementById('trust-response')
      if (section) {
        const available = section.offsetHeight - window.innerHeight
        const passed = window.scrollY - section.offsetTop
        setResponseProgress(Math.max(0, Math.min(1, passed / Math.max(1, available))))
      }
      const education = document.getElementById('good-education')
      if (education) {
        const available = education.offsetHeight - window.innerHeight
        const passed = window.scrollY - education.offsetTop
        setEducationProgress(Math.max(0, Math.min(1, passed / Math.max(1, available))))
      }
      const poverty = document.getElementById('good-poverty')
      if (poverty) {
        const available = poverty.offsetHeight - window.innerHeight
        const passed = window.scrollY - poverty.offsetTop
        setPovertyProgress(Math.max(0, Math.min(1, passed / Math.max(1, available))))
      }

    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
    }
  }, [])

  const setSectionRef = (index: number, node: HTMLElement | null) => {
    sections.current[index] = node
  }
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const activeGroup = pages[activePage]?.group ?? 'trust'

  const responseSteps = [
    { title: 'Εκπαίδευση & ψηφιακός αλφαβητισμός', text: 'Κατανοούμε ότι η ΤΝ είναι εργαλείο και όχι συνειδητή μηχανή. Η γνώση αντικαθιστά τον αόριστο φόβο.', tag: 'Κατανόηση' },
    { title: 'Εξηγήσιμη Τεχνητή Νοημοσύνη', text: 'Τα συστήματα δείχνουν με απλό τρόπο πώς έφτασαν σε ένα αποτέλεσμα, ώστε ο άνθρωπος να μπορεί να το ελέγξει.', tag: 'Εξήγηση' },
    { title: 'Σταδιακή εξοικείωση & συνεργασία', text: 'Η ΤΝ παρουσιάζεται ως co-pilot που ενισχύει την ανθρώπινη κρίση — όχι ως ο αντικαταστάτης της.', tag: 'Συνεργασία' },
    { title: 'Ηθική & διαφάνεια', text: 'Οι οργανισμοί εξηγούν ανοιχτά πώς χρησιμοποιούν δεδομένα, ποιος έχει ευθύνη και ποια είναι τα όρια.', tag: 'Λογοδοσία' },
  ]

  return (
    <main>
      <nav className="topbar expanded-nav" aria-label="Κύρια πλοήγηση παρουσίασης">
        <button className="brand" onClick={() => goTo('trust-intro')} aria-label="Επιστροφή στην αρχή">
          <img className="partner-logo" src="/assets/6ff9b.svg" alt="AHHH logo" />
          <span>AI 4 GOOD</span>
        </button>
        <div className="tabs" role="tablist" aria-label="Θεματικές ενότητες">
          {navigation.map((item) => (
            <button key={item.id} className={activeGroup === item.group ? 'tab active' : 'tab'} role="tab" aria-selected={activeGroup === item.group} onClick={() => goTo(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <aside className="progress-rail text-rail" aria-label={`Τρέχουσα ενότητα: ${pages[activePage].label}`}>
        <span className="rail-current">{pages[activePage].label}</span>
        <div className="rail-lines" aria-hidden="true">
          {pages.map((page, index) => (
            <button key={page.id} className={activePage === index ? 'rail-line active' : 'rail-line'} onClick={() => goTo(page.id)} tabIndex={-1} />
          ))}
        </div>
      </aside>

      <section id="trust-intro" ref={(node) => setSectionRef(0, node)} className="story-section trust-page">
        <div className="ambient-grid" />
        <div className="section-inner">
          <Heading title={<>Ο φόβος δεν είναι<br /><em>τεχνικό πρόβλημα.</em></>} lead="Η προκατάληψη απέναντι στην ΤΝ δεν ξεκινά από την ίδια την τεχνολογία. Ξεκινά από τον τρόπο που την αντιλαμβανόμαστε, την ερμηνεύουμε και — συχνά — τη φοβόμαστε." />
          <div className="intro-stage">
            <Orbit />
            <div className="intro-statements">
              <article><span className="statement-label">Το άγνωστο</span><h3>Καχυποψία πριν από την κατανόηση.</h3><p>Όταν ένα σύστημα μοιάζει αδιαφανές, η πρώτη ανθρώπινη αντίδραση είναι συχνά ο φόβος ή η πλήρης απόρριψή του.</p></article>
              <article><span className="statement-label">Η συνέπεια</span><h3>Η δυσπιστία σταματά την ωφέλιμη χρήση.</h3><p>Μια αρνητική στάση μπορεί να εμποδίσει εφαρμογές που θα υποστήριζαν την υγεία, την εκπαίδευση και την καθημερινή ζωή.</p></article>
              <div className="source-note">Harvard Business Review · “Algorithm Aversion” · 2020</div>
            </div>
          </div>
        </div>
      </section>

      <section id="trust-causes" ref={(node) => setSectionRef(1, node)} className="story-section trust-page">
        <div className="section-inner">
          <Heading title={<>Τέσσερις αιτίες.<br /><em>Μία κοινή δυσπιστία.</em></>} lead="Οι αντιδράσεις συνδέονται με την ανοχή μας στο λάθος, την ανάγκη ελέγχου, τη δημόσια αφήγηση και το κενό κατανόησης." />
          <div className="cause-matrix">
            {[
              ['Αποστροφή προς τους αλγορίθμους', 'Algorithm aversion', 'Συγχωρούμε ένα ανθρώπινο λάθος, αλλά ένα μόνο λάθος της μηχανής μπορεί να μηδενίσει την εμπιστοσύνη μας.'],
              ['Φόβος αντικατάστασης', 'Loss of control', 'Η ανησυχία ότι δεξιότητες και θέσεις εργασίας θα γίνουν περιττές μετατρέπει το εργαλείο σε απειλή.'],
              ['Παραπληροφόρηση & ΜΜΕ', 'Public narrative', 'Υπερβολές και καταστροφικά σενάρια ενισχύουν τον μύθο μιας αυτόνομης, «κακής» τεχνολογίας.'],
              ['Το «μαύρο κουτί»', 'Understanding gap', 'Όταν δεν γνωρίζουμε πώς προκύπτει μια απόφαση, δυσκολευόμαστε να την αξιολογήσουμε και να την εμπιστευτούμε.'],
            ].map(([title, term, text]) => (
              <article key={title} className="cause-panel"><span>{term}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <div className="source-note wide-source">Dietvorst, Simmons &amp; Massey · Journal of Experimental Psychology · 2015</div>
        </div>
      </section>

      <section id="trust-response" ref={(node) => setSectionRef(2, node)} className="response-scroll">
        <div className="response-sticky">
          <div className="section-inner">
            <Heading title={<>Η εμπιστοσύνη<br /><em>σχεδιάζεται.</em></>} lead="Η εμπιστοσύνη δεν ζητείται από τον χρήστη· κερδίζεται με γνώση, ορατές εξηγήσεις και συνεχή ανθρώπινη παρουσία." />
            <div className="response-path staged-path">
              <div className="path-line" aria-hidden="true"><span style={{ width: `${responseProgress * 100}%` }} /></div>
              {responseSteps.map((step, index) => (
                <article key={step.title} className={responseProgress >= index * 0.2 + 0.08 ? 'revealed' : ''}>
                  <i /><span>{step.tag}</span><h3>{step.title}</h3><p>{step.text}</p>
                </article>
              ))}
            </div>
            <div className="source-note wide-source">European Commission · Ethics Guidelines for Trustworthy AI · 2019</div>
          </div>
        </div>
      </section>

      <section id="trust-conclusion" ref={(node) => setSectionRef(3, node)} className="story-section trust-page conclusion-page">
        <div className="section-inner conclusion-inner">
          <div className="section-placeholder conclusion-placeholder" aria-hidden="true" />
          <h2>Κάθε τεχνολογική αλλαγή<br />συναντά πρώτα <em>αντίσταση.</em></h2>
          <p>Η προκατάληψη απέναντι στην ΤΝ είναι ανθρώπινη και αναμενόμενη. Δεν ξεπερνιέται αγνοώντας τον φόβο, αλλά μετατρέποντάς τον σε κατανόηση, συμμετοχή και έλεγχο.</p>
          <blockquote><span>Η ουσιαστική μετάβαση</span>από την καχυποψία στη συνειδητή συνεργασία ανθρώπου και μηχανής.</blockquote>
        </div>
      </section>

      <section id="good-intro" ref={(node) => setSectionRef(4, node)} className="story-section good-intro-page">
        <div className="section-inner">
          <Heading
            title={<>Νοημοσύνη με<br /><em>κοινωνικό σκοπό.</em></>}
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
        <DetailPage key={page.id} page={page} index={index + 5 + goodSections.length} setRef={setSectionRef} />
      ))}

      <footer className="university-footer">
        <div className="university-footer-inner">
          <div className="footer-heading">
            <div className="footer-institution">
              <img src="/assets/6ff9b.svg" alt="" />
              <span>Δημοκρίτειο Πανεπιστήμιο Θράκης</span>
            </div>
            <div>
              <span className="footer-eyebrow">Πανεπιστημιακή εργασία</span>
              <h2>Εργασία εξαμήνου<br /><em>Ψηφιακές δεξιότητες</em></h2>
            </div>
          </div>

          <div className="contributors" aria-label="Συντελεστές εργασίας">
            {[
              {
                role: 'Συντονιστής',
                name: 'Ιωάννης Μίρογλου',
                email: 'ioanmiro@cs.duth.gr',
                aem: '260098',
              },
              {
                role: 'Μέλος ομάδας',
                name: 'Μιχάλης Δενεκές',
                email: 'athadene@cs.duth.gr',
                aem: '260223',
              },
              {
                role: 'Μέλος ομάδας',
                name: 'Γιάννης Ελευθεριάδης',
                email: 'ioanelef3@cs.duth.gr',
                aem: '206154',
              },
              {
                role: 'Μέλος ομάδας',
                name: 'Βαγγέλης Ντάφος',
                email: 'evanntaf3@cs.duth.gr',
                aem: '250089',
              },
            ].map((contributor) => (
              <article key={contributor.aem} className="contributor">
                <span className="contributor-role">{contributor.role}</span>
                <h3>{contributor.name}</h3>
                <a href={`mailto:${contributor.email}`}>{contributor.email}</a>
                <div className="contributor-aem">
                  <span>ΑΕΜ</span>
                  <strong>{contributor.aem}</strong>
                </div>
              </article>
            ))}
          </div>

          <div className="footer-signoff">
            <span>AI 4 GOOD</span>
            <span>ΔΠΘ · 2025</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
