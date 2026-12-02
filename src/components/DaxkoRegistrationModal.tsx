import { useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Loader2,
  UserCheck,
  X,
} from 'lucide-react'
import { type Lang } from '../data/content'
import {
  ApiClientError,
  createDaxkoCheckoutLink,
  type DaxkoOffering,
  type PortalChild,
  startDaxkoRegistration,
  type StartRegistrationResponse,
  submitDaxkoBundleSteps,
} from '../services/daxkoApi'

interface DaxkoRegistrationModalProps {
  lang: Lang
  offering: DaxkoOffering
  eligibleMembers: PortalChild[]
  onClose: () => void
}

interface ParsedItem {
  id: string
  label: string
  description?: string
  required?: boolean
}

function extractArrayItems(raw: unknown, keys: string[]): ParsedItem[] {
  if (!raw || typeof raw !== 'object') return []
  const obj = raw as Record<string, unknown>
  let list: unknown[] = []
  for (const key of keys) {
    if (Array.isArray(obj[key])) {
      list = obj[key] as unknown[]
      break
    }
  }
  if (list.length === 0 && Array.isArray(raw)) list = raw

  const parsed: ParsedItem[] = []
  list.forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') return
    const item = entry as Record<string, unknown>
    const id = String(item.id ?? item.instance_id ?? item.question_id ?? item.agreement_id ?? idx)
    const label = String(
      item.name ?? item.label ?? item.question ?? item.title ?? item.text ?? `Item ${idx + 1}`
    )
    const description =
      typeof item.description === 'string'
        ? item.description
        : typeof item.body === 'string'
          ? item.body
          : undefined
    parsed.push({
      id,
      label,
      description,
      required: Boolean(item.required ?? true),
    })
  })
  return parsed
}

export function DaxkoRegistrationModal({
  lang,
  offering,
  eligibleMembers,
  onClose,
}: DaxkoRegistrationModalProps) {
  const isPt = lang === 'pt'
  const [selectedMemberId, setSelectedMemberId] = useState(eligibleMembers[0]?.memberId || '')
  const [cartData, setCartData] = useState<StartRegistrationResponse | null>(null)
  const [selectedInstanceIds, setSelectedInstanceIds] = useState<string[]>([])
  const [questionAnswers, setQuestionAnswers] = useState<Record<string, string>>({})
  const [acceptedAgreementIds, setAcceptedAgreementIds] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)

  const instances = cartData
    ? extractArrayItems(cartData.requirements.instances, ['instances', 'data', 'items'])
    : []
  const questions = cartData
    ? extractArrayItems(cartData.requirements.questions, ['questions', 'data', 'items'])
    : []
  const agreements = cartData
    ? extractArrayItems(cartData.requirements.agreements, ['agreements', 'waivers', 'data'])
    : []

  const handleStartCart = async () => {
    if (!selectedMemberId) return
    setBusy(true)
    setError(null)
    try {
      const result = await startDaxkoRegistration({
        memberId: selectedMemberId,
        programId: offering.programId,
        offeringId: offering.offeringId,
        locationId: offering.locationId,
      })
      setCartData(result)
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : isPt
            ? 'Não foi possível iniciar o carrinho de inscrição na Daxko.'
            : 'Could not initialize the Daxko registration cart.'
      )
    } finally {
      setBusy(false)
    }
  }

  const handleProceedToCheckout = async () => {
    if (!cartData) return
    setBusy(true)
    setError(null)

    try {
      const hasStepsToSubmit =
        instances.length > 0 || questions.length > 0 || agreements.length > 0

      if (hasStepsToSubmit) {
        await submitDaxkoBundleSteps(cartData.cartId, cartData.productBundleId, {
          ...(instances.length > 0
            ? {
                instances: {
                  instances: selectedInstanceIds.map((id) => ({ id, selected: true })),
                },
              }
            : {}),
          ...(questions.length > 0
            ? {
                questions: {
                  answers: Object.entries(questionAnswers).map(([question_id, answer]) => ({
                    question_id,
                    answer,
                  })),
                },
              }
            : {}),
          ...(agreements.length > 0
            ? {
                agreements: {
                  agreements: acceptedAgreementIds.map((id) => ({ id, accepted: true })),
                },
              }
            : {}),
        })
      }

      const linkResult = await createDaxkoCheckoutLink(cartData.cartId)
      setCheckoutUrl(linkResult.checkoutUrl)
      // Redirect parent to Daxko's official hosted checkout page
      window.location.assign(linkResult.checkoutUrl)
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : isPt
            ? 'Não foi possível gerar o link oficial de checkout da Daxko.'
            : 'Could not generate the official Daxko checkout link.'
      )
    } finally {
      setBusy(false)
    }
  }

  const toggleItem = (list: string[], id: string, setter: (next: string[]) => void) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2749]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daxko-reg-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border-2 border-[#D5E0FF] bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F7FF] text-[#1E2749] transition hover:bg-[#FFD23F]"
          aria-label="Close registration dialog"
        >
          <X className="h-4 w-4" />
        </button>

        <h3
          id="daxko-reg-title"
          className="font-display text-2xl font-black text-[#1E2749]"
        >
          {offering.offeringName}
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#5F6B8E]">
          {offering.programName} • {offering.locationName}
        </p>

        {error && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Step 1: Select Child */}
        {!cartData && (
          <div className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                {isPt
                  ? '1. Selecione a criança vinculada à sua conta'
                  : '1. Select a child linked to your account'}
              </label>

              {eligibleMembers.length === 0 ? (
                <div className="rounded-2xl border border-[#E8EEFF] bg-[#F4F7FF] p-4 text-sm font-semibold text-[#3A466E]">
                  {isPt
                    ? 'Nenhum dependente elegível foi encontrado na sua conta Daxko. Verifique os membros da sua unidade diretamente no portal Daxko.'
                    : 'No eligible dependents were found on your Daxko account. Please check your household unit in Daxko.'}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {eligibleMembers.map((member) => {
                    const active = selectedMemberId === member.memberId
                    return (
                      <button
                        key={member.memberId}
                        type="button"
                        onClick={() => setSelectedMemberId(member.memberId)}
                        className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3.5 text-left transition ${
                          active
                            ? 'border-[#1E2749] bg-[#FFFDF2]'
                            : 'border-[#E8EEFF] bg-white hover:border-[#B8C9FF]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD23F] font-display text-sm font-extrabold text-[#1E2749]">
                            {member.fullName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-display text-sm font-extrabold text-[#1E2749]">
                              {member.fullName}
                            </p>
                            <p className="text-xs font-semibold text-[#5F6B8E]">
                              {member.relationship || (isPt ? 'Membro da Unidade' : 'Unit Member')}
                              {typeof member.age === 'number'
                                ? ` • ${member.age} ${isPt ? 'anos' : 'yrs'}`
                                : ''}
                            </p>
                          </div>
                        </div>
                        {active && <UserCheck className="h-5 w-5 text-[#5168C8]" />}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-[#F4F7FF] p-4 text-xs font-semibold leading-relaxed text-[#3A466E]">
              {isPt
                ? 'Ao continuar, criaremos um carrinho oficial na Daxko para esta oferta e redirecionaremos você ao checkout seguro da Daxko para pagamento e confirmação.'
                : 'Continuing creates an official Daxko registration cart for this offering and redirects you to Daxko’s secure hosted checkout to finalize payment.'}
            </div>

            <button
              type="button"
              disabled={!selectedMemberId || busy}
              onClick={handleStartCart}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFD23F] px-6 py-3.5 text-sm font-extrabold text-[#1E2749] shadow-sm transition hover:bg-[#F5B700] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  {isPt ? 'Iniciar Inscrição na Daxko' : 'Start Daxko Registration'}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Step 2: Required Instances, Questions, Agreements & Checkout */}
        {cartData && !checkoutUrl && (
          <div className="mt-6 space-y-6">
            <div className="flex items-center gap-2 rounded-2xl bg-[#FFFDF2] px-4 py-3 text-xs font-extrabold text-[#1E2749] ring-1 ring-[#FFD23F]">
              <CheckCircle2 className="h-4 w-4 text-[#D99B00]" />
              {isPt
                ? `Carrinho Daxko criado (#${cartData.cartId}). Revise os requisitos abaixo.`
                : `Daxko cart created (#${cartData.cartId}). Complete any requirements below.`}
            </div>

            {instances.length > 0 && (
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                  {isPt ? 'Selecione as datas / sessões' : 'Select Sessions / Instances'}
                </h4>
                <div className="mt-2.5 space-y-2">
                  {instances.map((inst) => (
                    <label
                      key={inst.id}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8EEFF] p-3 hover:bg-[#F4F7FF]/50"
                    >
                      <input
                        type="checkbox"
                        checked={selectedInstanceIds.includes(inst.id)}
                        onChange={() =>
                          toggleItem(selectedInstanceIds, inst.id, setSelectedInstanceIds)
                        }
                        className="mt-0.5 h-4 w-4 rounded accent-[#1E2749]"
                      />
                      <span className="text-sm font-bold text-[#1E2749]">{inst.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {questions.length > 0 && (
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                  {isPt ? 'Informações obrigatórias do programa' : 'Required Program Questions'}
                </h4>
                <div className="mt-2.5 space-y-3">
                  {questions.map((q) => (
                    <div key={q.id}>
                      <label className="mb-1 block text-xs font-bold text-[#1E2749]">
                        {q.label}
                      </label>
                      <input
                        type="text"
                        required={q.required}
                        value={questionAnswers[q.id] || ''}
                        onChange={(e) =>
                          setQuestionAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        className="w-full rounded-xl border-2 border-[#E8EEFF] px-3.5 py-2.5 text-sm font-semibold text-[#1E2749] outline-none focus:border-[#8FA8FA]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {agreements.length > 0 && (
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#5168C8]">
                  {isPt ? 'Termos e autorizações' : 'Agreements & Waivers'}
                </h4>
                <div className="mt-2.5 space-y-2.5">
                  {agreements.map((ag) => (
                    <label
                      key={ag.id}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8EEFF] bg-[#F4F7FF]/50 p-3.5"
                    >
                      <input
                        type="checkbox"
                        checked={acceptedAgreementIds.includes(ag.id)}
                        onChange={() =>
                          toggleItem(acceptedAgreementIds, ag.id, setAcceptedAgreementIds)
                        }
                        className="mt-1 h-4 w-4 rounded accent-[#1E2749]"
                      />
                      <div className="text-xs leading-relaxed text-[#3A466E]">
                        <p className="font-extrabold text-[#1E2749]">{ag.label}</p>
                        {ag.description && <p className="mt-1">{ag.description}</p>}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {instances.length === 0 && questions.length === 0 && agreements.length === 0 && (
              <p className="text-sm font-semibold text-[#3A466E]">
                {isPt
                  ? 'Nenhum formulário adicional foi exigido antes do pagamento. Clique abaixo para concluir no checkout oficial da Daxko.'
                  : 'No extra questions were required before payment. Click below to finish on Daxko’s official hosted checkout.'}
              </p>
            )}

            <button
              type="button"
              disabled={busy}
              onClick={handleProceedToCheckout}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E2749] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#5168C8] disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#FFD23F]" />
              ) : (
                <>
                  {isPt ? 'Ir para o Checkout Oficial Daxko' : 'Continue to Official Daxko Checkout'}
                  <ExternalLink className="h-4 w-4 text-[#FFD23F]" />
                </>
              )}
            </button>
          </div>
        )}

        {checkoutUrl && (
          <div className="mt-6 rounded-2xl bg-[#FFFDF2] p-5 text-center ring-1 ring-[#FFD23F]">
            <p className="font-display text-base font-extrabold text-[#1E2749]">
              {isPt ? 'Redirecionando para o checkout Daxko...' : 'Redirecting to Daxko Checkout...'}
            </p>
            <a
              href={checkoutUrl}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#5168C8] underline"
            >
              {isPt ? 'Clique aqui caso não seja redirecionado' : 'Click here if not redirected'}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
