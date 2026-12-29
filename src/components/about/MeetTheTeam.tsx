"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type TeamMember = {
  name: string;
  role: string;
  description: string[];
  initials: string;
  image?: string;
  placeholder?: boolean;
};

const teamMembers: TeamMember[] = [
  {
    name: "Nandika Murali (she/her)",
    role: "Co-founder | Queer Gharana",
    initials: "NM",
    description: [
      "The tech-savy extrovert of the bunch. She is the unoffical head of QG's PR team, making sure to build connections and network everywhere she goes. She hopes QG will be a space where everyone can feel at home with their chosen family. Always striving to make it a comfortable space where everyone is welcome!",
      "Other than handling the tech-stuff and PR, she usually spends her time in her many hobbies be it the insane hours of music listening, creating art, playing sports or studying Japanese.",
    ],
    image: "/team/NM.jpg",
  },
  {
    name: "Shubhshree Rawat (she/her)",
    role: "Co-founder | Queer Gharana",
    initials: "SR",
    description: [
      "Shubhshree brings leadership, strategic thinking and a passion for community building to Queer Gharana. She hopes to build a space where queer people connect beyond identities, through shared interests, experiences and ideas. A community where people find strength in one another, stand by each other, and find a sense of belonging that feels like family.",
      "“Even in an empty room, you are never alone.”",
    ],
    image: "/team/SRjpg.jpg",
  },
  {
    name: "Jaanvi Thakur (she/her)",
    role: "Co-founder | Queer Gharana",
    initials: "JT",
    description: [
      "Jaanvi brings a love for writing and a knack for bringing structure to things at Queer Gharana. She is responsible for QG’s communications, financial management and internal coordination, including the administrative and logistical aspects of running the community. Having wanted a queer chosen family of her own, she hopes to build a space where people can show up as their most authentic selves, share their experiences openly and find acceptance, understanding and a sense of belonging.",
      "Outside QG, she enjoys reading, meditation, spirituality and philosophy. An explorer of life’s many questions, she believes in one simple philosophy: grow with the flow.",
    ],
    image: "/team/JT.jpg",
  },
  {
    name: "N. (he/him)",
    role: "Library Room Head | Queer Gharana",
    initials: "N",
    description: [
      "N developed his love for reading at a young age, with Geronimo Stilton and Enid Blyton's works. He now likes reading and discussing intersectional literature, and hopes to share his love for the art with others, while also getting deeper into it himself through the Club",
      "Outside of QG, he likes studying art of all kinds, going out exploring, making food and stuff for friends and himself, all while petting fat cats along the way :).",

    ],
    image: "/team/N.jpg",
  },
  {
    name: "K. D.",
    role: "Library Room Team | Queer Gharana",
    initials: "KD",
    description: [
      "The weirdo kid with all the Ideas that makes your events fun. In this character lie slight irrationality and eccentricity; But also is the walls of an empty room.",
      "Hoping QG is a place where minds alike meet and grow together.",
    ],
    image: "/team/kd.jpg",
  },
];

export default function MeetTheTeam() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!selectedMember) return;

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [selectedMember]);

  const closeModal = () => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      dialogRef.current?.close();
      setSelectedMember(null);
      setIsClosing(false);
      closeTimerRef.current = null;
    }, 180);
  };

  const openModal = (member: TeamMember) => {
    if (member.placeholder) return;
    setIsClosing(false);
    setSelectedMember(member);
  };

  return (
    <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
      <h2
        className="font-bold text-4xl lg:text-5xl text-black leading-tight mb-8"
        style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
      >
        Meet the team.
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
        {teamMembers.map((member) => (
          <button
            key={member.name}
            type="button"
            onClick={() => openModal(member)}
            disabled={member.placeholder}
            aria-label={member.placeholder ? `${member.name}, profile photo and description coming soon` : `Open full profile for ${member.name}`}
            className={`team-profile-card group text-left rounded-brand-lg border border-[#DB5E81]/15 bg-white/90 p-4 sm:p-5 shadow-soft transition-all duration-300 ${
              member.placeholder
                ? "cursor-default"
                : "hover:-translate-y-2 hover:border-[#DB5E81]/40 hover:shadow-[0_18px_45px_rgba(219,94,129,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5E81] focus-visible:ring-offset-4 focus-visible:ring-offset-[#fafafa]"
            }`}
          >
            <div className="relative mb-5 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-brand border border-black/[0.06] bg-[linear-gradient(145deg,#fff_0%,#FDF0F4_55%,#F2ECF8_100%)]">
              <div className="absolute inset-x-8 bottom-5 h-5 rounded-[50%] bg-[#DB5E81]/20 blur-lg transition-all duration-300 group-hover:bg-[#DB5E81]/30 group-hover:blur-xl" />
              {member.image && (
                <div className="relative z-10 h-[70%] w-[58%] overflow-hidden rounded-brand border border-black/10 bg-white/75 shadow-[8px_10px_24px_rgba(73,43,53,0.16)] ring-1 ring-white/60 transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-[1deg] group-hover:scale-[1.035]">
                  <Image
                    src={`/Queer-Gharana${member.image}`}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 58vw, (max-width: 1024px) 29vw, 220px"
                    unoptimized
                    className="object-cover"
                  />
                </div>
              )}
              {!member.placeholder && (
                <span className="absolute bottom-3 right-3 rounded-full border border-[#DB5E81]/20 bg-white/85 px-3 py-1 text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-[#DB5E81] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  View profile
                </span>
              )}
            </div>

            <div className="px-1 pb-1">
              <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight text-black transition-colors duration-200 group-hover:text-[#DB5E81]">
                {member.name}
              </h3>
              <p className="mt-2 text-sm text-[#DB5E81] font-display font-semibold">
                {member.role}
              </p>
              {member.placeholder && (
                <p className="mt-2 text-xs text-black/40 font-body">
                  Profile photo and description coming soon
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {selectedMember && (
        <dialog
          ref={dialogRef}
          aria-labelledby="team-profile-modal-title"
          onCancel={(event) => {
            event.preventDefault();
            closeModal();
          }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
          className="fixed inset-0 z-[100] m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-transparent p-0 text-black backdrop:bg-black/55 backdrop:backdrop-blur-sm [&[open]]:flex [&[open]]:items-center [&[open]]:justify-center"
        >
          <div
            role="document"
            className={`relative m-3 sm:m-6 max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] w-full max-w-[920px] overflow-y-auto rounded-brand-lg border border-[#DB5E81]/25 bg-[linear-gradient(135deg,#FFFDFE_0%,#FDF1F5_55%,#F4EFFA_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.28)] ${
              isClosing ? "team-modal-out" : "team-modal-in"
            }`}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close team member profile"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/90 text-xl text-black shadow-soft transition-colors hover:border-[#DB5E81] hover:bg-[#DB5E81] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5E81] focus-visible:ring-offset-2"
            >
              <span aria-hidden="true">×</span>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(260px,38%)_1fr]">
              <div className="relative flex min-h-72 md:min-h-[620px] items-center justify-center overflow-hidden rounded-t-brand-lg md:rounded-l-brand-lg md:rounded-tr-none border-b md:border-b-0 md:border-r border-black/10 bg-[radial-gradient(circle_at_50%_40%,rgba(219,94,129,0.18),transparent_48%),linear-gradient(145deg,#FFF_0%,#F7EAF0_100%)] p-8">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_20%,#DB5E81_0,transparent_1.5px)] [background-size:18px_18px]" />
                {selectedMember.image && (
                  <div className="relative h-64 w-52 overflow-hidden rounded-brand border border-black/10 bg-white/80 shadow-[12px_16px_36px_rgba(73,43,53,0.20)] ring-1 ring-black/10 sm:h-72 sm:w-60">
                    <Image
                      src={`/Queer-Gharana${selectedMember.image}`}
                      alt={selectedMember.name}
                      fill
                      sizes="(max-width: 640px) 208px, 240px"
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 lg:p-10 pr-14 sm:pr-16">
                <p className="mb-3 text-xs font-display font-semibold uppercase tracking-[0.16em] text-[#DB5E81]">
                  Queer Gharana Team
                </p>
                <h2
                  id="team-profile-modal-title"
                  className="font-display font-bold text-3xl sm:text-4xl leading-tight text-black"
                >
                  {selectedMember.name}
                </h2>
                <p className="mt-3 text-base text-[#DB5E81] font-display font-semibold">
                  {selectedMember.role}
                </p>

                <div className="mt-7 border-l-2 border-[#DB5E81]/40 pl-5 space-y-5">
                  {selectedMember.description.map((paragraph) => (
                    <p key={paragraph} className="text-sm sm:text-base text-black/70 font-body leading-7">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </dialog>
      )}

      <style jsx>{`
        .team-modal-in {
          animation: teamModalIn 220ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .team-modal-out {
          animation: teamModalOut 180ms cubic-bezier(0.4, 0, 1, 1);
        }
        @keyframes teamModalIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes teamModalOut {
          from {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          to {
            opacity: 0;
            transform: translateY(8px) scale(0.985);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .team-profile-card,
          .team-modal-in,
          .team-modal-out {
            transition: none;
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
