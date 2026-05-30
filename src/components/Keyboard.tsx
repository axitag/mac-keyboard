import React from "react";
import { buttonLists } from "@/assets/buttons";

const Keyboard = () => {
  return (
    <div className="my-40 flex w-full flex-col items-center">
      <div className="bg-mac grid max-w-4xl grid-rows-6 gap-2 rounded-3xl p-4 text-xs">
        {buttonLists.map((buttonList, idx) => (
          <div key={idx} className={`${buttonList.row.style}`}>
            {buttonList.row.characters.map((character, idx) =>
              character.character == "directions" ? (
                <div key={idx} className="btn-container justify-between">
                  <div className="flex max-h-5 justify-center text-center">
                    <div className="btn-arrow border-b-border border-r-border hover:border-t-border hover:border-l-border flex items-center justify-center border-r-2 border-b-2 hover:border-t-2 hover:border-r-0 hover:border-b-0 hover:border-l-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path
                          d="M11.293 7.293a1 1 0 0 1 1.32 -.083l.094 .083l6 6l.083 .094l.054 .077l.054 .096l.017 .036l.027 .067l.032 .108l.01 .053l.01 .06l.004 .057l.002 .059l-.002 .059l-.005 .058l-.009 .06l-.01 .052l-.032 .108l-.027 .067l-.07 .132l-.065 .09l-.073 .081l-.094 .083l-.077 .054l-.096 .054l-.036 .017l-.067 .027l-.108 .032l-.053 .01l-.06 .01l-.057 .004l-.059 .002h-12c-.852 0 -1.297 -.986 -.783 -1.623l.076 -.084l6 -6z"
                          fill="currentColor"
                          strokeWidth="0"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div className="mt-2 flex max-h-5 justify-center text-center">
                    <div className="btn-arrow border-b-border border-r-border hover:border-t-border hover:border-l-border flex items-center justify-center border-r-2 border-b-2 hover:border-t-2 hover:border-r-0 hover:border-b-0 hover:border-l-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path
                          d="M13.883 5.007l.058 -.005h.118l.058 .005l.06 .009l.052 .01l.108 .032l.067 .027l.132 .07l.09 .065l.081 .073l.083 .094l.054 .077l.054 .096l.017 .036l.027 .067l.032 .108l.01 .053l.01 .06l.004 .057l.002 .059v12c0 .852 -.986 1.297 -1.623 .783l-.084 -.076l-6 -6a1 1 0 0 1 -.083 -1.32l.083 -.094l6 -6l.094 -.083l.077 -.054l.096 -.054l.036 -.017l.067 -.027l.108 -.032l.053 -.01l.06 -.01z"
                          fill="currentColor"
                          strokeWidth="0"
                        ></path>
                      </svg>
                    </div>
                    <div className="btn-arrow border-b-border border-r-border hover:border-t-border hover:border-l-border flex items-center justify-center border-r-2 border-b-2 hover:border-t-2 hover:border-r-0 hover:border-b-0 hover:border-l-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path
                          d="M18 9c.852 0 1.297 .986 .783 1.623l-.076 .084l-6 6a1 1 0 0 1 -1.32 .083l-.094 -.083l-6 -6l-.083 -.094l-.054 -.077l-.054 -.096l-.017 -.036l-.027 -.067l-.032 -.108l-.01 -.053l-.01 -.06l-.004 -.057v-.118l.005 -.058l.009 -.06l.01 -.052l.032 -.108l.027 -.067l.07 -.132l.065 -.09l.073 -.081l.094 -.083l.077 -.054l.096 -.054l.036 -.017l.067 -.027l.108 -.032l.053 -.01l.06 -.01l.057 -.004l12.059 -.002z"
                          fill="currentColor"
                          strokeWidth="0"
                        ></path>
                      </svg>
                    </div>
                    <div className="btn-arrow border-b-border border-r-border hover:border-t-border hover:border-l-border flex items-center justify-center border-r-2 border-b-2 hover:border-t-2 hover:border-r-0 hover:border-b-0 hover:border-l-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path
                          d="M9 6c0 -.852 .986 -1.297 1.623 -.783l.084 .076l6 6a1 1 0 0 1 .083 1.32l-.083 .094l-6 6l-.094 .083l-.077 .054l-.096 .054l-.036 .017l-.067 .027l-.108 .032l-.053 .01l-.06 .01l-.057 .004l-.059 .002l-.059 -.002l-.058 -.005l-.06 -.009l-.052 -.01l-.108 -.032l-.067 -.027l-.132 -.07l-.09 -.065l-.081 -.073l-.083 -.094l-.054 -.077l-.054 -.096l-.017 -.036l-.027 -.067l-.032 -.108l-.01 -.053l-.01 -.06l-.004 -.057l-.002 -12.059z"
                          fill="currentColor"
                          strokeWidth="0"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  style={{ padding: character.character2 == "finger" ? 0 : 4 }}
                  key={idx}
                  className={`${character.style}`}
                >
                  {character.info == "special" ? (
                    <div className="flex-col items-center justify-between">
                      <div className={character.span1}>
                        {character.character}
                      </div>
                      <div className={character.span2}>
                        {character.character2}
                      </div>
                    </div>
                  ) : (
                    character.character
                  )}
                </div>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Keyboard;
