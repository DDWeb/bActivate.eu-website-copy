import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import styles from './Home.module.css';
import ReviewsSection from '@/components/ReviewsSection';
import WebinarSignup from '@/components/WebinarSignup';
import LiteYouTube from '@/components/LiteYouTube';
import InternalLinks from '@/components/InternalLinks';
import ProductFacts from '@/components/ProductFacts';
import KeyTakeaways from '@/components/KeyTakeaways';
import MostRead from '@/components/MostRead';

export default function Home() {
  useEffect(() => {
    document.title = 'bActivate Finds the Infection Swabs Miss | Problem Mares';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'bActivate detects hidden uterine infections in problem mares. Used at Hagyard with 83% pregnancy rate. One vial per activation cycle.');
  }, []);
  return (
    <main>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <div className={styles.heroFlex}>
            <div className={styles.heroText}>
              <div className={styles.heroEyebrow}>Facilitate mare pregnancy</div>
              <h1 className={styles.heroTitle}>
                Problem getting your mare in foal? <br />
                bActivate finds the infection swabs miss.
              </h1>
              <p className={styles.heroSubtitle}>
                In clinical series, 47 to 87% of problem mares carried a dormant uterine infection that the standard swab had missed. bActivate activates the dormant infections that standard tests miss, so your veterinarian can treat them and give barren mares a second chance.
              </p>
            </div>
            <div className={styles.heroSilhouette}>
              <img
                src="/images/bActivate-hest-roed.gif"
                alt="Silhouette"
                width={300}
                height={300}
                className={styles.silhouetteImageHero}
              />
            </div>
          </div>

          <div className={styles.heroVideoWrapper}>
            <div className={styles.videoContainer}>
              <LiteYouTube id="mgfn2AyUAQw" title="What can I do about a problem mare that won't get pregnant? Dr. Morten Rønn Petersen" className={styles.video} poster="/images/morten-forside-cover-1200.webp" posterSrcSet="/images/morten-forside-cover-640.webp 640w, /images/morten-forside-cover-1200.webp 1200w" posterSizes="(max-width: 900px) 100vw, 860px" eager />
            </div>
          </div>
        </div>
      </section>

      <KeyTakeaways />

      {/* How bActivate works Section */}
      <section className={styles.howItWorksSection}>
        <div className={styles.container}>
          <div className={styles.howItWorksGrid}>
            <div className={styles.howItWorksText}>
              <h2 className={styles.sectionHeadingSmall}>How bActivate works?</h2>
              <p className={styles.description}>
                Dormant bacteria are difficult to diagnose by standard techniques and highly tolerant to antibiotic. Efficient handling thus requires re-activation of the bacteria. This can be achieved by instillation of bActivate, a bacterial growth medium, into the uterus.
              </p>
              <Link to="/how-to-use" className={styles.btnRedSquare}>
                See how it works
              </Link>
            </div>
            <div className={styles.howItWorksVideo}>
              <div className={styles.videoContainer}>
                <LiteYouTube id="S3keE-CpFV4" title="How bActivate works: finding a hidden uterine infection in a mare. Dr. Morten Rønn Petersen" className={styles.video} poster="/images/morten-how-it-works-cover-640.webp" posterSrcSet="/images/morten-how-it-works-cover-640.webp 640w, /images/morten-how-it-works-cover-1200.webp 1200w" posterSizes="(max-width: 900px) 100vw, 560px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <MostRead />

      {/* What is bActivateSection */}
      <section className={styles.whatIsSection}>
        <div className={styles.container}>
          <div className={styles.whatIsHeader}>
            <div className={styles.eyebrowRed}>bActivate</div>
            <h2 className={styles.sectionTitleLarge}>What is bActivate?</h2>
            <p className={styles.description}>
              bActivate is a bacterial growth medium capable of re-activating dormant streptococcal infections in the uterus of brood mares.
            </p>
            <Link to="/what-is-bactivate" className={styles.btnRedSquare}>
              What bActivate is
            </Link>
          </div>
        </div>
      </section>

      {/* Longer interview: Prof. Bojesen */}
      <section className={styles.whatIsSection}>
        <div className={styles.container}>
          <div className={styles.whatIsHeader}>
            <div className={styles.eyebrowRed}>Problem mares</div>
            <h2 className={styles.sectionTitleLarge}>Why problem mares stay empty</h2>
            <p className={styles.description}>
              Prof. Anders Miki Bojesen, Professor of Veterinary Microbiology at the University of Copenhagen and co-developer of bActivate, on dormant uterine infections and how activation culture finds them (3 minutes).
            </p>
          </div>
          <div className={styles.heroVideoWrapper}>
            <div className={styles.videoContainer}>
              <LiteYouTube id="_1QPkyXkFgs" title="Problem Mares Solution With Professor Anders Miki Bojesen" className={styles.video} poster="/images/video-cover-1200.webp" posterSrcSet="/images/video-cover-640.webp 640w, /images/video-cover-1200.webp 1200w" posterSizes="(max-width: 900px) 100vw, 860px" />
            </div>
          </div>
        </div>
      </section>


      {/* When to use Section - Two images */}
      <section className={styles.featureSectionWhite}>
        <div className={styles.container}>
          <div className={styles.featureGridTwoImages}>
            <div className={styles.twoImagesGroup}>
              <img src="/images/2_77-550.webp" srcSet="/images/2_77-400.webp 400w, /images/2_77-550.webp 550w" sizes="(max-width: 768px) 45vw, 350px" alt="Bay foal with a white star standing beside its mare" width={400} height={300} className={styles.featureImg} loading="lazy" />
              <img src="/images/3_82-550.webp" srcSet="/images/3_82-400.webp 400w, /images/3_82-550.webp 550w" sizes="(max-width: 768px) 45vw, 350px" alt="bActivate box and 10 ml vial of bacterial growth medium" width={400} height={300} className={styles.featureImg} loading="lazy" />
            </div>
            <div className={styles.featureTextSide}>
              <div className={styles.eyebrowRed}>Application</div>
              <h2 className={styles.sectionTitleLarge}>When to use?</h2>
              <p className={styles.description}>
                Some mares are still not pregnant at the end of the breeding season, despite fertile stallions and experienced veterinary supervision.
              </p>
              <Link to="/when-to-use" className={styles.btnRedSquare}>
                When to use it
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How to use Section - Two images reversed */}
      <section className={styles.featureSectionWhite}>
        <div className={styles.container}>
          <div className={styles.featureGridTwoImagesReversed}>
            <div className={styles.featureTextSide}>
              <div className={styles.eyebrowRed}>Application</div>
              <h2 className={styles.sectionTitleLarge}>How to use?</h2>
              <p className={styles.description}>
                bActivate is to be used in mares with reduced <a href="/glossary#uterine-defence-mechanisms">uterine defence mechanisms</a> (the uterus's own ability to <a href="/blog/fluid-in-mares-uterus-after-breeding">clear bacteria and fluid after breeding</a>) and in mares suspected of having a chronic subclinical infection.
              </p>
              <Link to="/how-to-use" className={styles.btnRedSquare}>
                The protocol, step by step
              </Link>
            </div>
            <div className={styles.twoImagesGroup}>
              <img src="/images/colt-in-field-800.webp" srcSet="/images/colt-in-field-400.webp 400w, /images/colt-in-field-800.webp 800w" sizes="(max-width: 768px) 45vw, 350px" alt="Bay foal standing in a grass field" width={400} height={300} className={styles.featureImg} loading="lazy" />
              <img src="/images/horses-2504677-800.webp" srcSet="/images/horses-2504677-400.webp 400w, /images/horses-2504677-800.webp 800w" sizes="(max-width: 768px) 45vw, 350px" alt="Mare and foal" width={400} height={300} className={styles.featureImg} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Our products Section */}
      <section className={styles.ourProductsSection}>
        <div className={styles.container}>
          <div className={styles.productsFlex}>
            <div className={styles.productsText}>
              <div className={styles.eyebrowRed}>Shop</div>
              <h2 className={styles.sectionTitleLarge}>Our products</h2>
              <p className={styles.description}>
                The concept behind bActivate (promoting bacterial-activation) was discovered by Morten Rønn Petersen, DVM, PhD and Professor Anders Miki Bojesen, DVM, PhD.
              </p>
              <Link to="/shop" className={styles.btnRedSmall}>
                SHOP
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Men Behind Section */}
      <section className={styles.menBehindFullSection}>
        <div className={styles.container}>
          <div className={styles.menBehindContent}>
            <h2 className={styles.menBehindTitle}>Who developed bActivate</h2>
            <p className={styles.menBehindText}>
              Every season, some mares fail to get in foal. Now two Danish researchers have identified what might be wrong and produced a product, which can facilitate diagnostics. Veterinarians at the world's largest equine hospital in Kentucky have successfully tested the product.
            </p>
            <Link to="/about-us" className={styles.btnWhiteSolid}>
              Meet the founders
            </Link>
          </div>
        </div>
      </section>

      <ProductFacts short />

      <InternalLinks links={[
          { to: '/when-to-use#risk-checklist', label: 'Is my mare at risk?', description: 'The six signs, why they count, and what to ask the vet' },
        { to: '/blog/why-a-clean-swab-does-not-rule-out-infection-in-a-problem-mare', label: 'A clean swab is not a clean mare', description: 'Why a negative culture does not clear a problem mare' },
        { to: '/swab-culture-vs-bactivate', label: 'Swab vs biopsy vs bActivate', description: 'Detection rates of the three sampling options, side by side' },
        { to: '/is-my-mare-a-candidate', label: 'Is my mare a candidate?', description: 'Seven questions, two minutes', plain: true },
      ]} />

      <WebinarSignup />

      <ReviewsSection />

    </main>
  );
}
