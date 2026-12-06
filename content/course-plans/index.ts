import type { CoursePlan } from "./types";
import { technionGeneticsPlan } from "./technion-genetics";
import { tauGeneticsPlan } from "./tau-genetics";
import { technionBiochemIntroPlan } from "./technion-biochem-intro";
import { technionMetabolicPlan } from "./technion-metabolic";
import { technionMolecularPlan } from "./technion-molecular";
import { technionCellPlan } from "./technion-cell";
import { technionGeneExpressionPlan } from "./technion-gene-expression";
import { technionPhysiologyPlan } from "./technion-physiology";
import { technionMicroViroPlan } from "./technion-micro-viro";
import { technionPlantPhysiologyPlan } from "./technion-plant-physiology";
import { technionBiology1Plan } from "./technion-biology-1";
import { technionEvolutionPlan } from "./technion-evolution";
import { technionZoologyPlan } from "./technion-zoology";
import { technionEndocrinologyPlan } from "./technion-endocrinology";
import { technionImmunologyPlan } from "./technion-immunology";
import { technionDevelopmentalPlan } from "./technion-developmental";
import { technionEcologyPlan } from "./technion-ecology";
import { technionNeurobiologyPlan } from "./technion-neurobiology";
import { technionRnaPlan } from "./technion-rna";
import { technionUbiquitinPlan } from "./technion-ubiquitin";
import { technionDrugsPlan } from "./technion-drugs";
import { technionBiostatisticsPlan } from "./technion-biostatistics";
import { technionVirologyPlan } from "./technion-virology";
import { technionBioinformaticsPlan } from "./technion-bioinformatics";
import { technionHumanGeneticsPlan } from "./technion-human-genetics";
import { technionCancerPlan } from "./technion-cancer";
import { technionMetabolicDiseasePlan } from "./technion-metabolic-disease";
import { technionBiophysicsPlan } from "./technion-biophysics";
import { technionComputationalPlan } from "./technion-computational";
import { technionPathogensPlan } from "./technion-pathogens";
import { technionStemCellsPlan } from "./technion-stem-cells";
import { technionSystemsPlan } from "./technion-systems";
import { tauBioIntroAPlan } from "./tau-bio-intro-a";
import { tauBioIntroBPlan } from "./tau-bio-intro-b";
import { tauBioIntroCPlan } from "./tau-bio-intro-c";
import { tauEvolutionPlan } from "./tau-evolution";
import { tauEcologyPlan } from "./tau-ecology";
import { tauBioinformaticsPlan } from "./tau-bioinformatics";
import { tauMicrobiologyPlan } from "./tau-microbiology";
import { hujiStatisticsPlan, tauStatisticsPlan, haifaStatisticsPlan, bguProbabilityPlan, bguStatisticsPlan } from "./statistics-rest";
import { hujiHumanGeneticsPlan, hujiMicrobialEcologyPlan, hujiAnimalBehaviorPlan, hujiNeuralBehaviorPlan, hujiPlantDevelopmentPlan, hujiClocksPlan, hujiBiostatAdvPlan, hujiCancerPlan, hujiMicroscopyPlan, hujiPathogenCellPlan, hujiNcrnaPlan, hujiRStatsPlan, hujiAnimalEvolutionPlan, hujiEvoDevoPlan, hujiEnergyOrganellesPlan, hujiPhageEngineeringPlan, hujiProteinDesignPlan, hujiIronPlan } from "./huji-electives";
import { bguBirdsPlan, bguBehavioralEcologyPlan, bguMobileDnaPlan, bguGeneRegulationPlan, bguProteinsEnzymesPlan, bguAppliedBiochemPlan, bguPsychopharmacologyPlan, bguNeuralNetworksPlan, bguBacterialGeneticsPlan, bguMicrobialEcologyPlan, bguMicrobialEcologyCompPlan, bguCellBPlan, bguImmunologyPlan, bguEndoDevelopmentPlan, bguSpatialEcologyPlan, bguSensorimotorPlan, bguEpidemicVirusesPlan, bguMicroscopyPlan } from "./bgu-electives";
import { biuPlantStressPlan, biuLearningMemoryPlan, biuDifferentiationEpigeneticsPlan, biuDigestionPlan, biuEndocrinologyPlan, biuMolVirologyPlan, biuRnaWorldPlan, biuPtmPlan, biuSociomicrobiologyPlan, biuAgingPlan, biuNucleusPlan, biuAddictionPlan, biuCancerImmunologyPlan, biuCellStressPlan, biuSocialBehaviorPlan, biuGrowthDeathPlan, biuBrainFunctionsPlan, biuNeuroimmunologyPlan, biuDrugDevelopmentPlan, biuDiseasedBrainPlan, biuCellGeneTherapyPlan, biuMicrobiomeHostPlan, biuReproductionPlan, biuHematologicMalignanciesPlan, biuIonChannelsPlan, biuHumanMachinePlan, biuBiospherePlan, biuMedicalCannabisPlan, biuWholeOrganismPlan, biuAdvancedGeneticsPlan, biuProteomePlan, biuHeartPlan, biuMarineBiologyPlan, biuTranscriptionControlPlan } from "./biu-electives";
import { tauMolEvolutionPlan, tauPlantPathogenPlan, tauCellSignalingPlan, tauInfectiousPlan, tauEndocrinePlan, tauMicrobialGeneticsPlan, tauDevelopmentalPlan, tauAnimalBehaviorPlan, tauVertebratesPlan, tauBrainImagingPlan, tauVirusesPlan, tauHumanEvolutionPlan, tauFaunaBirdsAmphibiansPlan, tauAnimalCognitionPlan, tauImmunologyPlan, tauInvertebratesPlan, tauNeuroinflammationPlan, tauInsectsPlan, tauInflammationPlan, tauPlantMolApproachesPlan, tauMicroalgaePlan, tauAnimalMotionPlan } from "./tau-electives";
import { biuGeneralAPlan, biuGeneralBPlan, biuEcologyPlan, biuImmunologyPlan, biuPlantPhysiologyPlan, biuBioinformaticsPlan, bguPlantSciencesPlan, bguAnimalPhysiologyPlan, bguBiochemBPlan, bguGeneticEngineeringPlan, bguPlantPhysiologyPlan } from "./biu-bgu-rest";
import { haifaCellAPlan, haifaGeneticEngineeringPlan, haifaMolecularBPlan, haifaHumanPhysiologyPlan, haifaBioinformaticsPlan, haifaEcologyPlan, haifaImmunologyPlan, haifaPlantSciencesPlan, haifaSystemsPhysiologyPlan, haifaEmbryologyPlan, haifaNeurobiologyPlan } from "./haifa-rest";
import { tauBiochemistryPlan, tauZoologyPlan, tauPhysiologyPlan, tauCellPlan, tauMolecularBiotechPlan, tauPlantMolecularPlan, tauNeurobiologyPlan } from "./tau-year2";
import { biuAnimalPhysiologyPlan, biuBiochemAPlan, biuBiochemBPlan, biuBiostatisticsPlan } from "./biu-a";
import { biuCellPlan, biuCellFunctionPlan, biuGeneticsPlan, biuMicrobiologyPlan, biuMolecularAPlan, biuMolecularBPlan, biuSystemsPhysiologyPlan, biuVirologyPlan } from "./biu-b";
import { hujiOrganismPlan, hujiCellIntroPlan, hujiBiochemCellPlan, hujiGeneticsIntroPlan, hujiEcologyIntroPlan, hujiEvolutionIntroPlan, hujiPlantIntroPlan, hujiPhysiologyIntroPlan } from "./huji-a";
import { hujiMolecularPlan, hujiCellAdvPlan, hujiBiochemAdvPlan, hujiGeneticsAdvPlan, hujiDevelopmentalPlan, hujiEcologyAdvPlan, hujiNeuroPlan, hujiNeuroPhysPlan, hujiImmunologyPlan, hujiMicroIntroPlan, hujiMicroAdvPlan, hujiPlantAdvPlan, hujiBioinformaticsPlan } from "./huji-b";
import { bguCellPlan, bguBiochemAPlan, bguGeneticsPlan, bguEcologyPlan, bguEvolutionPlan, bguMicrobiologyPlan, bguMolecularPlan, bguBioinformaticsPlan, bguOrganismsPlan, haifaCellBPlan, haifaBiochemAPlan, haifaBiochemBPlan, haifaGeneticsPlan, haifaMolecularPlan, haifaMicrobiologyPlan, haifaEcologyEvolutionPlan } from "./bgu-haifa";

export const COURSE_PLANS: CoursePlan[] = [technionGeneticsPlan, tauGeneticsPlan, technionBiochemIntroPlan, technionMetabolicPlan, technionMolecularPlan, technionCellPlan, technionGeneExpressionPlan, technionPhysiologyPlan, technionMicroViroPlan, technionPlantPhysiologyPlan, technionBiology1Plan, technionEvolutionPlan, technionZoologyPlan, technionEndocrinologyPlan, technionImmunologyPlan, technionDevelopmentalPlan, technionEcologyPlan, technionNeurobiologyPlan, technionRnaPlan, technionUbiquitinPlan, technionDrugsPlan, technionBiostatisticsPlan, technionVirologyPlan, technionBioinformaticsPlan, technionHumanGeneticsPlan, technionCancerPlan, technionMetabolicDiseasePlan, technionBiophysicsPlan, technionComputationalPlan, technionPathogensPlan, technionStemCellsPlan, technionSystemsPlan, tauBioIntroAPlan, tauBioIntroBPlan, tauBioIntroCPlan, tauEvolutionPlan, tauEcologyPlan, tauBioinformaticsPlan, tauMicrobiologyPlan, tauBiochemistryPlan, tauZoologyPlan, tauPhysiologyPlan, tauCellPlan, tauMolecularBiotechPlan, tauPlantMolecularPlan, tauNeurobiologyPlan, biuAnimalPhysiologyPlan, biuBiochemAPlan, biuBiochemBPlan, biuBiostatisticsPlan, biuCellPlan, biuCellFunctionPlan, biuGeneticsPlan, biuMicrobiologyPlan, biuMolecularAPlan, biuMolecularBPlan, biuSystemsPhysiologyPlan, biuVirologyPlan, hujiOrganismPlan, hujiCellIntroPlan, hujiBiochemCellPlan, hujiGeneticsIntroPlan, hujiEcologyIntroPlan, hujiEvolutionIntroPlan, hujiPlantIntroPlan, hujiPhysiologyIntroPlan, hujiMolecularPlan, hujiCellAdvPlan, hujiBiochemAdvPlan, hujiGeneticsAdvPlan, hujiDevelopmentalPlan, hujiEcologyAdvPlan, hujiNeuroPlan, hujiNeuroPhysPlan, hujiImmunologyPlan, hujiMicroIntroPlan, hujiMicroAdvPlan, hujiPlantAdvPlan, hujiBioinformaticsPlan, bguCellPlan, bguBiochemAPlan, bguGeneticsPlan, bguEcologyPlan, bguEvolutionPlan, bguMicrobiologyPlan, bguMolecularPlan, bguBioinformaticsPlan, bguOrganismsPlan, haifaCellBPlan, haifaBiochemAPlan, haifaBiochemBPlan, haifaGeneticsPlan, haifaMolecularPlan, haifaMicrobiologyPlan, haifaEcologyEvolutionPlan, haifaCellAPlan, haifaGeneticEngineeringPlan, haifaMolecularBPlan, haifaHumanPhysiologyPlan, haifaBioinformaticsPlan, haifaEcologyPlan, haifaImmunologyPlan, haifaPlantSciencesPlan, haifaSystemsPhysiologyPlan, haifaEmbryologyPlan, haifaNeurobiologyPlan, biuGeneralAPlan, biuGeneralBPlan, biuEcologyPlan, biuImmunologyPlan, biuPlantPhysiologyPlan, biuBioinformaticsPlan, bguPlantSciencesPlan, bguAnimalPhysiologyPlan, bguBiochemBPlan, bguGeneticEngineeringPlan, bguPlantPhysiologyPlan, hujiStatisticsPlan, tauStatisticsPlan, haifaStatisticsPlan, bguProbabilityPlan, bguStatisticsPlan, hujiHumanGeneticsPlan, hujiMicrobialEcologyPlan, hujiAnimalBehaviorPlan, hujiNeuralBehaviorPlan, hujiPlantDevelopmentPlan, hujiClocksPlan, hujiBiostatAdvPlan, hujiCancerPlan, hujiMicroscopyPlan, hujiPathogenCellPlan, hujiNcrnaPlan, hujiRStatsPlan, hujiAnimalEvolutionPlan, hujiEvoDevoPlan, hujiEnergyOrganellesPlan, hujiPhageEngineeringPlan, hujiProteinDesignPlan, hujiIronPlan, bguBirdsPlan, bguBehavioralEcologyPlan, bguMobileDnaPlan, bguGeneRegulationPlan, bguProteinsEnzymesPlan, bguAppliedBiochemPlan, bguPsychopharmacologyPlan, bguNeuralNetworksPlan, bguBacterialGeneticsPlan, bguMicrobialEcologyPlan, bguMicrobialEcologyCompPlan, bguCellBPlan, bguImmunologyPlan, bguEndoDevelopmentPlan, bguSpatialEcologyPlan, bguSensorimotorPlan, bguEpidemicVirusesPlan, bguMicroscopyPlan, tauMolEvolutionPlan, tauPlantPathogenPlan, tauCellSignalingPlan, tauInfectiousPlan, tauEndocrinePlan, tauMicrobialGeneticsPlan, tauDevelopmentalPlan, tauAnimalBehaviorPlan, tauVertebratesPlan, tauBrainImagingPlan, tauVirusesPlan, tauHumanEvolutionPlan, tauFaunaBirdsAmphibiansPlan, tauAnimalCognitionPlan, tauImmunologyPlan, tauInvertebratesPlan, tauNeuroinflammationPlan, tauInsectsPlan, tauInflammationPlan, tauPlantMolApproachesPlan, tauMicroalgaePlan, tauAnimalMotionPlan, biuPlantStressPlan, biuLearningMemoryPlan, biuDifferentiationEpigeneticsPlan, biuDigestionPlan, biuEndocrinologyPlan, biuMolVirologyPlan, biuRnaWorldPlan, biuPtmPlan, biuSociomicrobiologyPlan, biuAgingPlan, biuNucleusPlan, biuAddictionPlan, biuCancerImmunologyPlan, biuCellStressPlan, biuSocialBehaviorPlan, biuGrowthDeathPlan, biuBrainFunctionsPlan, biuNeuroimmunologyPlan, biuDrugDevelopmentPlan, biuDiseasedBrainPlan, biuCellGeneTherapyPlan, biuMicrobiomeHostPlan, biuReproductionPlan, biuHematologicMalignanciesPlan, biuIonChannelsPlan, biuHumanMachinePlan, biuBiospherePlan, biuMedicalCannabisPlan, biuWholeOrganismPlan, biuAdvancedGeneticsPlan, biuProteomePlan, biuHeartPlan, biuMarineBiologyPlan, biuTranscriptionControlPlan];

export const planForCourse = (slug: string) => COURSE_PLANS.find((p) => p.courseSlug === slug);

// Number of study units (lessons) a course plan links to, or null without a plan. Plans without lessons count
// their DB readings and animations. The course cards use this instead of the DB unit list, which predates the plans.
export const planUnitCount = (slug: string): number | null => {
  const p = planForCourse(slug);
  if (!p) return null;
  const items = p.topics.flatMap((t) => t.items);
  const lessons = new Set(items.flatMap((i) => (i.kind === "lesson" ? [i.slug] : [])));
  if (lessons.size) return lessons.size;
  return new Set(items.flatMap((i) => (i.kind === "subtopic" ? [`s:${i.id}`] : i.kind === "process" ? [`p:${i.slug}`] : []))).size;
};
