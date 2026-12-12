function Stepper({ steps, currentStep = 1 }) {
  return (
    <nav aria-label="Onboarding progress" className="w-full">
      <div className="relative mx-auto flex items-start justify-between">
        <div
          aria-hidden="true"
          className="absolute top-[7px] right-[18%] left-[18%] h-[3px] rounded-full bg-[#e5e7eb]"
        >
          <div
            className="h-full rounded-full bg-[#0ecfc0] transition-all duration-300"
            style={{
              width:
                steps.length > 1
                  ? `${Math.min(100, Math.max(0, ((currentStep - 0.5) / (steps.length - 1)) * 100))}%`
                  : '100%',
            }}
          />
        </div>

        {steps.map((label, index) => {
          const stepNumber = index + 1
          const isActive = stepNumber === currentStep
          const isCompleted = stepNumber < currentStep

          return (
            <div key={label} className="relative z-10 flex flex-1 flex-col items-center text-center">
              <span
                aria-current={isActive ? 'step' : undefined}
                className={`flex size-[15px] items-center justify-center rounded-full ${
                  isActive || isCompleted
                    ? 'border-[2.5px] border-[#0ecfc0] bg-white'
                    : 'bg-[#e5e7eb]'
                }`}
              />
              <span
                className={`mt-2 font-manrope text-[10px] leading-[17px] font-semibold ${
                  isActive || isCompleted ? 'text-black' : 'text-[#6e6e6e]'
                }`}
              >
                {label}
              </span>
            </div>
          )
        })}
      </div>
    </nav>
  )
}

export default Stepper
