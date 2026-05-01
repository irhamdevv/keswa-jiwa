import AppLayout from "../layout/AppLayout"
import StepConsultation from "../layout/telemedicine/StepConsultation.jsx"
import StepPayment from "../layout/telemedicine/StepPayment.jsx"
import StepProfessional from "../layout/telemedicine/StepProfessional.jsx"
import StepSchedule from "../layout/telemedicine/StepSchedule.jsx"
import StepWaitingRoom from "../layout/telemedicine/StepWaitingRoom.jsx"
import { useTelemedicineStore } from "../store/useTelemedicineStore"

// import StepProfessional from "../features/telemedicine/StepProfessional"
// import StepSchedule from "../features/telemedicine/StepSchedule"
// import StepServiceType from "../features/telemedicine/StepServiceType"
// import StepPayment from "../features/telemedicine/StepPayment"
// import StepWaitingRoom from "../features/telemedicine/StepWaitingRoom"
// import StepConsultation from "../features/telemedicine/StepConsultation"

export default function Telemedicine() {
  const { step } = useTelemedicineStore()

  const renderStep = () => {
    switch (step) {
      case 1: return <StepProfessional />
      case 2: return <StepSchedule />
      // case 3: return <StepServiceType />
      case 4: return <StepPayment />
      case 5: return <StepWaitingRoom />
      case 6: return <StepConsultation />
      default: return <StepProfessional />
    }
  }

  return (
    <AppLayout>
      {renderStep()}
    </AppLayout>
  )
}