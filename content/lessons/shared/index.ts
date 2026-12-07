import type { Lesson } from "../types";
import { shSexualSelection } from "./sh-sexual-selection";
import { shHeart } from "./sh-heart";
import { shVessels } from "./sh-vessels";
import { shRespiration } from "./sh-respiration";
import { shHomeostasisAutonomic } from "./sh-homeostasis-autonomic";
import { shMotorControl } from "./sh-motor-control";
import { shSomatosensory } from "./sh-somatosensory";
import { shMineralPhloem } from "./sh-mineral-phloem";
import { shQuantitativeGenetics } from "./sh-quantitative-genetics";
import { shPlantDiversity } from "./sh-plant-diversity";
import { shMolluscs } from "./sh-molluscs";
import { shCoexistence } from "./sh-coexistence";
import { shMutualismParasitism } from "./sh-mutualism-parasitism";
import { shBehavioralEcology } from "./sh-behavioral-ecology";
import { shDigestion } from "./sh-digestion";
import { shSpecialSenses } from "./sh-special-senses";
import { shPhylogenetics } from "./sh-phylogenetics";
import { shMolMethods } from "./sh-mol-methods";
import { shBacterialGeneticsMethods } from "./sh-bacterial-genetics-methods";
import { shPlantReproduction } from "./sh-plant-reproduction";
import { shGametogenesisFertilization } from "./sh-gametogenesis-fertilization";
import { shAging } from "./sh-aging";
import { shTwins } from "./sh-twins";
import { shNeuralPatterning } from "./sh-neural-patterning";
import { shSkeleton } from "./sh-skeleton";
import { shIdpsCondensates } from "./sh-idps-condensates";
import { shProteinMethodsDynamics } from "./sh-protein-methods-dynamics";
import { shOxidativeFolding } from "./sh-oxidative-folding";
import { shCommunityTheory } from "./sh-community-theory";
import { shFieldResearch } from "./sh-field-research";
import { shHeme } from "./sh-heme";
import { shBrainEnergy } from "./sh-brain-energy";
import { shLaminaPeroxisome } from "./sh-lamina-peroxisome";
import { shTwoWayAnova } from "./sh-two-way-anova";
import { shPlantAnatomyMetabolites } from "./sh-plant-anatomy-metabolites";
import { shPlantRespiration } from "./sh-plant-respiration";
import { shHodgkinHuxley } from "./sh-hodgkin-huxley";
import { shEchinoderms } from "./sh-echinoderms";
import { shGenomicsData } from "./sh-genomics-data";
import { shMachineLearning } from "./sh-machine-learning";
import { shEvoMethods } from "./sh-evo-methods";
import { shLandscapeEcology } from "./sh-landscape-ecology";
import { shTransgenicMice } from "./sh-transgenic-mice";
import { shFungi } from "./sh-fungi";
import { shRetroviruses } from "./sh-retroviruses";
import { shViralDisease } from "./sh-viral-disease";
import { shParasitology } from "./sh-parasitology";
import { shProteinDesign } from "./sh-protein-design";
import { shFishAmphibians } from "./sh-fish-amphibians";
import { shAmniotes } from "./sh-amniotes";
import { shThermoregulation } from "./sh-thermoregulation";
import { shGeneTherapy } from "./sh-gene-therapy";
import { shPlastids } from "./sh-plastids";
import { shPlantSignals } from "./sh-plant-signals";
import { shNeuromodulators } from "./sh-neuromodulators";
import { shInteroception } from "./sh-interoception";
import { shPsychiatric } from "./sh-psychiatric";
import { shStatsMore } from "./sh-stats-more";
import { shNavigationMigration } from "./sh-navigation-migration";
import { shAnimalClocks } from "./sh-animal-clocks";
import { shMicroscopy } from "./sh-microscopy";
import { shNeuroethology } from "./sh-neuroethology";
import { shMri } from "./sh-mri";
import { shNeuralNetworks } from "./sh-neural-networks";
import { shEstimation } from "./sh-estimation";
import { shIron } from "./sh-iron";
import { shHemeMalignancies } from "./sh-heme-malignancies";
import { shNeuroprosthetics } from "./sh-neuroprosthetics";
import { shYeastGenetics } from "./sh-yeast-genetics";
import { shCannabis } from "./sh-cannabis";

/* Units written for the other universities' tracks (phase 2, 2026-11-25): each fills a gap named by the official
   syllabi of several courses, so the course a unit "belongs" to is only the first one that needed it. */
export const SHARED_LESSONS: Lesson[] = [
  shSexualSelection, shHeart, shVessels, shRespiration, shHomeostasisAutonomic, shMotorControl, shSomatosensory,
  shMineralPhloem, shQuantitativeGenetics, shPlantDiversity, shMolluscs, shCoexistence, shMutualismParasitism,
  // phase 2b (2026-11-28)
  shBehavioralEcology, shDigestion, shSpecialSenses, shPhylogenetics, shMolMethods, shBacterialGeneticsMethods,
  shPlantReproduction,
  // phase 2c (2026-11-30): the virology / pathogen gaps, written in an Opus 5 session
  shTransgenicMice, shFungi, shRetroviruses, shViralDisease, shParasitology,
  // phase 2c (2026-11-30): HUJI developmental, advanced biochemistry and advanced ecology (Claude)
  shGametogenesisFertilization, shAging, shTwins, shNeuralPatterning, shSkeleton, shIdpsCondensates,
  shProteinMethodsDynamics, shOxidativeFolding, shCommunityTheory, shFieldResearch,
  // phase 2d (2026-12-01): remaining single-course gaps (Claude)
  shHeme, shBrainEnergy, shLaminaPeroxisome, shTwoWayAnova, shPlantAnatomyMetabolites, shPlantRespiration,
  shHodgkinHuxley, shEchinoderms, shGenomicsData, shMachineLearning, shEvoMethods, shLandscapeEcology,
  // phase 3 (2026-12-06): TAU and HUJI-statistics gaps (Codex drafts, reviewed by Claude + Codex)
  shProteinDesign, shFishAmphibians, shAmniotes, shThermoregulation, shGeneTherapy, shPlastids,
  shPlantSignals, shNeuromodulators, shInteroception, shPsychiatric, shStatsMore,
  // phase B (2026-12-06): gaps of the HUJI/BGU/TAU electives (Codex drafts, reviewed by Claude + Codex)
  shNavigationMigration, shAnimalClocks, shMicroscopy, shNeuroethology, shMri, shNeuralNetworks, shEstimation, shIron,
  // phase B (2026-12-07): BIU elective gaps (Codex drafts, Codex review)
  shHemeMalignancies, shNeuroprosthetics, shYeastGenetics, shCannabis,
];
