"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Modal from "@/components/Modal";
import { searchExerciseLibrary } from "./action";
// import { BODY_PARTS_LIST } from "@/lib/exerciseDb";
import { message } from "antd";

const LegIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="currentColor"
      d="M122.7 21.11c17.4 39.04 44.6 77.48 75.7 113.69c24.1-31 63.7-52.84 107-72.49c-8.9-14.35-18.4-28.29-28.2-41.2zm192 56.8c-30.8 13.97-59 28.89-80.2 46.19c12.6-3.1 26.6-5.8 40.8-7.8c15.4-2.2 30.8-3.7 44.8-3.5q6.75.15 13.2.9c-5.5-11.9-11.8-23.9-18.6-35.79m.5 53.39c-11.6 0-24.5 1-37.4 2.8c-25.2 3.5-50.8 10-66.4 15.5c4.9 5.4 9.9 10.8 14.9 16.2c31.2-15.2 64.2-29.1 104.1-33.8c-4.7-.4-9.8-.6-15.2-.7m31.9 17.4c-41.4 2-74.9 15-107.7 30.8c3.5 3.5 7 7.1 10.6 10.6c1.7-.4 3.5-.8 5.4-1.1c10.4-1.9 23.5-3.2 37.5-3.9c7-.4 14.2-.6 21.3-.6c14.7 0 29.2.9 41.7 3.2c-1.1-11.6-4.1-24.8-8.8-39m-37.9 53.9c-5.2 0-10.4.2-15.4.4c-13.3.7-25.9 2.1-35.2 3.7c-.3.1-.5.1-.8.2l-3.3 2.4c-5.4 4-10.1 8.8-14.3 14.4c38.8-2.1 78.6-9.2 107.3-19c-11.1-1.5-24.7-2.2-38.3-2.1m32.8 23c-28.3 8.5-62.6 14-96.7 16c28.1 11.2 57.2 10.4 84.8 4.4c3.9-6.8 7.9-13.6 11.9-20.4m-116.3 26.6c-6 16.6-10.1 36-13.8 57c-7.6 43.6-13.5 92.6-36.7 133c-6.7 18.7-10.5 34.3-9.1 40.4c.7 3.1 1.4 4.2 5.1 5.8c3.7 1.5 11 2.6 22.2 1.7h163.1c2.7-5.3 5.1-9.2 5.2-9.7c0-.4.4 0-1.1-1.7c-1.4-1.7-5.1-4.7-11.8-8.3c-17.2-9.3-30.5-13.4-46.2-17.7s-33.7-8.7-58.5-18.6l-9.5-3.8l4.9-9c25.2-45.1 50.2-100.8 79.5-155c-30.1 4.3-62.5 2.1-93.3-14.1"
    />
  </svg>
);

const SelectIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 1024 1024"
  >
    <path d="M0 0h1024v1024H0z" fill="none" />
    <path
      fill="currentColor"
      d="M77.2 415a64 64 0 0 1 90.5 0L394 641.3l452.5-452.5a64 64 0 1 1 90.6 90.5l-543 543l-317-316.8a64 64 0 0 1 0-90.5"
    />
  </svg>
);

const SholderIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="currentColor"
      d="M87.49 27.99C58.7 27.99 35.5 51.17 35.5 80c0 28.8 23.2 52 52 52s52-23.2 52-52c0-28.83-23.2-52.01-52.01-52.01M219.5 54.55c-2.6 4.13-4 9.58-4.5 15.32c-20.8-.7-39.2-1.03-58.3-.73c.8 6.29 1.1 12.15.4 18c19.8-.25 39.1 0 58.2.77c.3 3.12.7 5.96 1.2 8.26c-11.9 24.43-25.4 44.13-32.3 70.43c2.3 24.6 5.2 53.2 23.1 77.7c5 19.9 9.1 39.7 14.6 59.6c2.1-25.1 7.6-51.9 21.4-79.2c-1.9-9.1-2.1-17.2-1.3-25.7c-4.2-8.1-9.8-16.2-19.2-24c12.9-23.8 13.2-46.2 17.6-71.8l19.5-4.78c1.8-2.39 3.3-4.92 4.4-7.56c31 2.54 61.2 6.27 90.6 10.94c.6-6.09 2-11.99 4.1-17.56c-29.6-4.75-60-8.55-91.2-11.17c0-4.55-.4-9.28-1.1-14.13c-17.1-2.57-31.6-6.06-47.2-4.39m205 2.44c-28.8 0-52 23.18-52 52.01c0 28.8 23.2 52 52 52s52-23.2 52-52c0-28.83-23.2-52.01-52-52.01m-135 108.11c-7.5 0-14.6 3.9-20.3 11.6c-5.8 7.6-9.7 18.8-9.7 31.3c0 6.6 1.1 13.6 3 19.1c8.9-3.1 18.1-7.5 26.7-15c7.9 6.4 16.6 10.9 26.8 15c2.2-5.9 3.5-11.9 3.5-19.1c0-12.5-3.9-23.7-9.7-31.3c-5.7-7.7-12.8-11.6-20.3-11.6m-.3 58.9c-6.8 10.6-8.8 14.7-21.7 12.9c5.3 7.4 12.7 14.1 22 14c10.4-.1 17.2-6.5 21.8-13.8c-11.2.8-16.9-3.1-22.1-13.1m60.8 28.3c2.4 25.1 3.6 39.4 1.5 63.8c2.2 3.2 2.8 19.1 11.1 22.5c-12.8 6.5-17.6 24.1-24.6 31c-18.2 21.6-31.1 55.3-43.6 86.3c3.7 12.8 8.3 25.5 13.7 38.1H365c-5.6-27.2-13.6-54.7-22.2-82.1c3.4-5.4 3-4 6.5-23c14.9-10.2 47.2-27.3 52.6-49.6c-5-19.9-11.7-32.8-23.5-49.9c2.8-24.2-16.2-30.8-28.4-37.1m-100.3 3.4c-3.5 10.4-5.9 20.7-7.6 30.9l13.9-1.2c-3.2-9.7-4.9-20.1-6.3-29.7m65.9 3.5c-7.4 6-16.4 9.7-26.1 9.7c-7.4 0-14.3-2.1-20.4-5.7c.5 2.4.9 4.8 1.5 7.2c1.9 8.5 4.7 16.8 8 22.4c3.2 5.5 6 7.5 8.9 7.7c3.1.2 6.6-1.5 10.9-6.7c4.4-5.2 8.7-13.2 12.2-21.4c1.9-4.5 3.6-9 5-13.2m17.4 5c-2.8 7.9-5.3 14.6-8.6 21.5l9.8.5c-.2-7.3-.6-14.6-1.2-22m-69.4 38.7l-23.7 2c-.6 7.7-.9 15.4-1.1 23l94.6-1.5c.7-7.3 1-14.7 1.1-22.1l-20.5-1.1c-7.6 8.6-18.5 15.7-27.7 15.3c-10.3-.7-17.8-7.7-22.7-15.6m65.6 41.5l-90.4 1.5c-.9 9.3 6.9 16.2 12.3 20.3l66.7-.2c7.2-8 8.6-11.2 11.4-21.6M236 376.8c-14.4 39-29.7 77.9-41.2 117.2h53.1c6.7-12.3 12.8-24.9 18-37.8c-.7-31.9-14.5-62.9-29.9-79.4m70.3 7.3l-41.9.1c7.8 13.1 11.8 28.8 15 45.6l8.3-.8c6.1-15.2 10.6-30.7 18.6-44.9"
    />
  </svg>
);

const BackIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 5.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0Z" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m14.36 15l.944-.546c1.075-.622 1.612-.933 1.684-1.376a1 1 0 0 0 .01-.209c-.036-.446-.546-.79-1.565-1.478l-4.707-3.177C8.877 6.966 8.452 4.69 9.75 3"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10.726 8.214C8.226 10.714 7 17.632 7 21m6.373-11l-2.647-1.786C8.877 6.966 8.452 4.69 9.75 3m4.61 12l.943-.546c1.075-.622 1.612-.933 1.684-1.376a1 1 0 0 0 .01-.209c-.036-.446-.546-.79-1.565-1.478L13.373 10m0 0a15.6 15.6 0 0 0-1.77 2.894c-.44.927-.659 1.39-.618 1.92c.04.528.382 1.033 1.065 2.044C13.026 18.3 14.027 19.865 15 21m-4.015-6.187L8 14"
      />
    </g>
  </svg>
);

const WaistIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 48 48"
  >
    <path d="M0 0h48v48H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M38.5 5.5h-29a4 4 0 0 0-4 4v29a4 4 0 0 0 4 4h29a4 4 0 0 0 4-4v-29a4 4 0 0 0-4-4m-6.058 21.81c2.267-3.364.23-8.357-3.248-8.921m7.455 8.514c1.09.789 3.39 1.06 5.064 1.034q.355-.005.668.001m-11.76-.045c1.749-.553 4.14-1.176 6.028-.99c2.076-2.42.177-7.608-4.979-7.29c.769-1.816 3.697-3.453 5.49-2.11c1.686-.797 3.793-.614 5.296.342M21.78 16.537c-1.436.044-2.461-.202-3.506.201c-.342.133-.893.624-1.38.909c-.062-.832-.135-1.815-.369-2.74c-.48-1.9-1.641-3.556-4.122-3.646c-3.46-.127-6.231 3.128-4.298 7.11c.516 1.063 1.233 1.898 2.578 2.526c.519.242.57 1.132.393 1.612c.344-.013.676-.007 1.06-.085c.634.17.992.681 1.674.534c.315.657.826.56 1.073.303c.42-.436.764-.981 1.028-1.485c1.295.324 1.978 1.288 2.742 2.159c.33 3.497 1.683 5.795 4.557 4.289c.714.546 1.58.85 2.488.788m1.644-11.964c-.898-.662-3.513-.855-4.504 1.876c-.393 2.356.265 4.864 2.23 6.725c.327 2.427.891 4.256 1.777 6.122c-1.123-.13-2.306.087-3.225.383c-1.231.397-3.61.888-5.214.768c-.557-.258-1.208.059-2.007.253m.986-.315c1.075-2.505 1.095-5.763 1.268-8.925c2.406 3.18 4.213 1.423 3.296-2.088c-.253-1.289-.921-2.708-.888-3.891c.026-.89.723-1.557 1.517-1.805c2.051-.641 3.916-.037 5.68 1.716c2.506 1.25 2.635 4.092.767 5.373a19.5 19.5 0 0 1 1.51 11.947c-3.077 1.397-6.498.88-12.076.696l-2.886.58c-.399.081-2.701.668-2.827-.357c-.596-.265-.867-.692-.541-.951c-.504-.129-.816-.378-.859-.796c-.57-.096-.3-.344-.166-.736c-.377-.162-.65-.392-.272-.75c.417-.393.663-.682 1.093-.753c1.827-.3 3.44-.271 4.398 1.055m-4.34 2.693l-1.026.855l-2.107.02c-.34.007-.504-.45-.376-.72c-.227-.258-.343-.76-.092-1.017c-.204-.318-.157-.842.122-1.064c-.418-.223-.05-1.4.79-1.082c.365-.512 1.128-.933 1.593-.913l.722.13c.918-.422 1.715-1.122 2.882-.97c-.251-1.654-.216-3.071.092-4.408c.148-.641.294-1.057.21-1.763c-.057-.49-.34-.823-.436-1.336"
    />
  </svg>
);

const Cardio = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor">
      <path d="M17 4a2 2 0 1 1-4 0a2 2 0 0 1 4 0" />
      <path
        fillRule="evenodd"
        d="M6.21 6.047a5.02 5.02 0 0 1 4.637-.357a1.817 1.817 0 0 1 .569 2.955l-1.654 1.654a.84.84 0 0 0 .056 1.24l.997.83a2.6 2.6 0 0 1 .935 1.998V16a.75.75 0 0 1-1.5 0v-1.633a1.1 1.1 0 0 0-.396-.846l-.996-.83A2.34 2.34 0 0 1 8.7 9.238l1.654-1.654a.317.317 0 0 0-.1-.516a3.52 3.52 0 0 0-3.25.25L4.898 8.637a.75.75 0 0 1-.795-1.272z"
        clipRule="evenodd"
      />
      <path d="M3.087 22h16.402a2.511 2.511 0 1 0-.433-4.985l-.163.029L20.033 9v-.003c.053-.35.085-.553.124-.699a.6.6 0 0 1 .04-.115l.006-.012l.002-.001l.01-.007a.6.6 0 0 1 .114-.046c.145-.046.346-.087.695-.157l1.123-.225a.75.75 0 1 0-.294-1.47l-1.157.23c-.303.062-.589.119-.823.194a1.73 1.73 0 0 0-.755.447c-.227.238-.34.51-.41.776c-.064.237-.107.525-.153.832l-.005.034l-1.21 8.538L2.9 19.843A1.087 1.087 0 0 0 3.086 22" />
      <path
        d="M11.75 10a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1-.75-.75m-4.22 3.47a.75.75 0 0 1 0 1.06l-.328.329l-.085.085c-.494.495-.885.886-1.393 1.097c-.509.21-1.061.21-1.76.21l-.12-.001H3a.75.75 0 0 1 0-1.5h.843c.879 0 1.11-.013 1.307-.095c.198-.082.37-.236.991-.857l.329-.328a.75.75 0 0 1 1.06 0"
        opacity=".5"
      />
    </g>
  </svg>
);

const ArmIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 64 64"
  >
    <path d="M0 0h64v64H0z" fill="none" />
    <path
      fill="currentColor"
      d="M61.88 45.061c-.073-.799-.143-1.552-.092-2.121c.451-5.027-1.014-9.559-4.236-13.103c-3.655-4.021-9.417-6.422-15.412-6.422c-8.348 0-15.345 4.374-18.718 11.701l-.025.057c-.775-2.853-1.557-4.833-2.183-6.42c-1.058-2.684-1.626-4.123-1.171-7.279a3.84 3.84 0 0 0 2.207-1.012q.158.011.324.012c1.135 0 2.119-.43 2.83-1.196l.088.001c1.413 0 2.616-.611 3.417-1.689c1.954-.164 3.304-1.342 3.571-3.157c.36-2.436-.492-9.254-2.333-11.4C29.417 2.18 28.611 2 28.065 2c-3.115 0-7.987.719-12.123 1.788C8.404 5.736 7.226 7.703 7.039 9.2c-.765 6.177-1.899 11.687-2.901 16.549c-1.42 6.888-2.541 12.329-1.999 16.607c.211 1.669.632 3.101 1.038 4.484c.508 1.726 1.031 3.511 1.208 5.952c.243 3.393 3.907 5.339 10.053 5.339c2.409 0 4.866-.314 6.882-.873C23.792 58.442 31.949 62 40.661 62c2.996 0 5.787-.428 8.299-1.272c12.853-4.326 13.43-10.112 12.92-15.667M4.124 42.103C3.258 35.27 7.191 24.255 9.025 9.449c.311-2.505 11.713-5.127 17.985-5.41c-.255.205-.438.474-.462.76c.752-.341 1.875-.451 2.426.673c.029-.188.041-.355.041-.511c.288.564.551 1.333.773 2.209c.279 1.26.435 2.552.438 3.849c.002.901.198 4.113-1.285 3.695c-.914-.258-.937-1.101-1.198-1.969c-.402-1.357-1.11-2.921-1.024-4.363c-.349 1.415.066 3.113.22 4.544c.088.833.664 3.084-.356 3.391c-.564.173-1.218-.224-1.685-.515c-.178-.112-.311-.931-.376-1.161c-.402-1.406-1.122-3.023-1.03-4.5c-.352 1.332-.009 2.937.103 4.302c.069.846.496 2.68-.458 3.106c-1.08.565-1.246-.805-1.446-1.523c-.371-1.333-.974-2.791-.958-4.189c-.377 1.703.066 3.697.139 5.441c.039.866-1.776 1.648-2.453 1.104c-1.061-.853-1.24-2.85-1.36-4.141c.318.434.774.995 1.353.938c-.492-.561-.701-1.523-1.03-2.205c-.302-.56-.915-1.893-1.636-1.915c.111.239.719 1.886.625 2.06c-.293.545-.578 1.099-.904 1.621c-.277.439-1.081 1.838-1.73 1.415c-.701-.454-1.141-2.487-1.141-2.487s.026 2.535.932 3.122c.858.558 1.836-.322 2.404-.95c.113 1.205.439 2.618 1.168 3.55c-2.142 9.499 1.801 9.404 4.459 22.102c0 0 1.752-2.583 3.284-5.91c3.343-7.262 10.316-10.498 17.038-10.498c6.666 0 13.804 3.408 16.398 9.3c.857 1.946 1.07 4.272.838 6.834c-.379 4.173 3.739 10.962-11.622 16.063c-12.189 4.047-27.181-3.713-27.181-3.713c-4.112 1.344-13.728 1.931-13.931-.917c-.335-4.665-1.816-7.04-2.259-10.548"
    />
    <path
      fill="currentColor"
      d="M34.245 53.57c2.677.982 5.586 1.249 8.392.915c2.808-.34 5.556-1.257 7.95-2.803c1.188-.778 2.293-1.714 3.182-2.837c.869-1.127 1.573-2.429 1.736-3.81c-1.728 2.114-3.926 3.278-6.191 4.203c-2.277.9-4.672 1.461-7.086 1.75c-2.416.279-4.855.282-7.271-.093a21.3 21.3 0 0 1-7.174-2.484c1.364 2.402 3.804 4.179 6.462 5.159M25.566 6.85c.424-2.749-2.332-1.844-2.428-.672c.752-.342 1.877-.451 2.428.672m-2.725 1.52c.425-2.75-2.33-1.847-2.426-.671c.752-.345 1.876-.453 2.426.671m-3.147 1.587c.425-2.749-2.33-1.845-2.426-.671c.753-.345 1.875-.452 2.426.671"
    />
  </svg>
);
const FitchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 16 16"
  >
    <path d="M0 0h16v16H0z" fill="none" />
    <path
      fill="currentColor"
      d="m13.854 8.854l-5 5a.5.5 0 0 1-.708 0l-5-5a.5.5 0 0 1 .707-.707l4.146 4.146v-1.866a.5.5 0 0 1 1 0v1.866l4.146-4.146a.5.5 0 0 1 .707.707zM8.5 9a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-1 0v2a.5.5 0 0 0 .5.5m0-4a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-1 0v2a.5.5 0 0 0 .5.5"
    />
  </svg>
);
const AllICon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="currentColor"
      d="m77.492 18.457l-17.726 3.127L69.09 74.47a1631 1631 0 0 0-15.8 2.54l-6.503-36.89l-17.726 3.124l6.49 36.795a1878 1878 0 0 0-17.196 3.112l3.292 17.696c5.728-1.066 11.397-2.09 17.028-3.084l7.056 40.02l17.727-3.124l-7.04-39.93q7.956-1.319 15.798-2.54l9.777 55.45l17.727-3.126l-9.697-54.99a1416 1416 0 0 1 25.18-3.38c15.54 46.39 34.697 99.995 66.936 134.448C190.86 250.992 192 268 214.56 310C192 348 176 412 167.21 471l-48 6v15H192c16-48 64-144 64-144s48 96 64 144h72.79v-15l-48-6C336 412 320 348 294 310c26-42 24.175-59.585 35.83-89.377c32.25-34.452 51.42-88.075 66.967-134.478c8.314 1.04 16.697 2.16 25.18 3.38l-9.696 54.99l17.728 3.124l9.777-55.45q7.843 1.221 15.8 2.54l-7.042 39.93l17.727 3.125l7.056-40.02c5.63.993 11.3 2.017 17.028 3.083l3.292-17.696c-5.78-1.075-11.507-2.11-17.195-3.113l6.49-36.796l-17.727-3.125l-6.504 36.89a1565 1565 0 0 0-15.8-2.54l9.324-52.886l-17.726-3.127l-9.406 53.35C365.982 63.31 310.982 59.04 256 59.04c-54.98 0-109.983 4.27-169.102 12.767zM256 76.98c35.53 0 71.07 1.83 107.822 5.463c-14.082 34.858-38.454 73.504-63.203 101.967C290.293 199.27 274.35 209 256 209s-34.294-9.73-44.62-24.59c-24.748-28.463-49.12-67.11-63.202-101.967c36.75-3.633 72.29-5.463 107.822-5.463M256 97c-20.835 0-39 20.24-39 47s18.165 47 39 47s39-20.24 39-47s-18.165-47-39-47"
    />
  </svg>
);

const LowerLegs = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 15 15"
  >
    <path d="M0 0h15v15H0z" fill="none" />
    <path
      fill="currentColor"
      d="M1.3 1.5c-.04 0-.08.03-.08.08v6.55c0 .27-.07.54-.21.78c-1.74 3.04-1.29 4.51 1.8 4.59c.16 0 .32-.03.48-.08l1.8-.6c.23-.07.47-.11.71-.11h.95c.34 0 .68.08.98.22l.7.34c.31.15.64.23.98.23h1.6c.22 0 .43-.05.62-.13l.26-.12c.03-.02.08-.02.12 0l.25.12c.2.08.41.13.62.13h.8c.73 0 1.32-.59 1.32-1.32c0-.15-.12-.26-.26-.26h-.89c-.38 0-.78-.14-1.18-.31l-.4-.18c-.32-.15-.64-.29-.94-.38c-.12-.03-.26-.07-.4-.13c-1.63-.59-4.44-2.05-4.62-3.16l-.68-6.19c-.01-.04-.04-.07-.08-.07zm1.74 6.96c.31.01.55.26.55.57v.3c0 .22.02.39.08.53c.06.15.18.33.6.45c.3.1.47.41.38.71c-.1.29-.41.46-.71.37c-.69-.21-1.11-.6-1.31-1.11c-.13-.3-.16-.63-.17-.9l.01-.36c0-.31.25-.56.57-.56"
    />
  </svg>
);

const ChestIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="currentColor"
      d="M196.629 18c5.912 17.013 14.242 32.992 22.43 38.557c9.701 6.593 23.321 9.89 36.941 9.89s27.24-3.297 36.941-9.89c8.188-5.565 16.518-21.544 22.43-38.557H196.63zm-16.424 8.264c-12.18 19.569-25.92 40.841-54.713 56.945c12.332 18.881 15.63 38.117 11.809 55.26c29.675-.906 58.603 2.266 90.732 13.486l.115.057l.114.06c8.228 4.423 19.276 11.506 27.738 22.31c8.462-10.804 19.51-17.887 27.738-22.31l.114-.06l.115-.057c32.13-11.22 61.057-14.392 90.732-13.486c-3.821-17.143-.523-36.379 11.809-55.26c-28.794-16.104-42.533-37.376-54.713-56.945c-5.946 17.839-14.404 35.438-28.736 45.18c-6.636 4.51-14.087 7.903-21.948 10.189c2.346 16.9 19.092 31.4 33.03 46.367c-13.482 0-25.88.216-34.108-8.078c-9.017-9.09-11.305-21.722-11.695-35.592a91.6 91.6 0 0 1-28.39-.586c-.343 14.102-2.57 26.96-11.716 36.178c-8.228 8.294-20.625 8.078-34.107 8.078c14.251-15.304 31.434-30.12 33.16-47.512c-6.533-2.223-12.731-5.23-18.344-9.045c-14.332-9.741-22.79-27.34-28.736-45.18zM99.143 87.775c-17.69.11-39.135 7.635-56.498 19.15c-10.28 6.819-18.751 14.923-24.645 22.913v67.908c24.558 3.093 70.735-25.185 97.006-65.355c3.765-11.413 6.445-25.011-7.963-43.977c-2.466-.35-5.193-.745-7.9-.639m313.714 0c-2.707-.106-5.434.29-7.9.64c-14.408 18.965-11.728 32.563-7.963 43.976c26.27 40.17 72.448 68.448 97.006 65.355v-67.908c-5.894-7.99-14.365-16.094-24.645-22.912c-17.363-11.516-38.807-19.04-56.498-19.15zm-262.36 67.57c-63.148.5-88.27 46.696-99.104 129.22c4.602 3.195 12.321 6.723 22.263 9.404c47.449 12.526 97.552 8.55 148.375 1.25c11.224-2.647 23.381-10.45 24.969-23.219v-77.945c-5.536-12.054-17.133-22.852-27.14-26.053c-27.14-8.68-50.033-12.81-69.364-12.656zm211.007 0c-19.33-.152-42.224 3.977-69.363 12.657c-10.008 3.2-21.605 13.999-27.141 26.053V272c1.588 12.77 13.745 20.572 24.969 23.219c50.823 7.3 100.926 11.276 148.375-1.25c9.942-2.681 17.661-6.21 22.263-9.405c-10.834-82.523-35.956-128.718-99.103-129.218zM18 205.874v118.719c21.138-37.657 24.415-68.827 30.182-115.512c-9.019 1.421-19.768-1.08-30.182-3.207m476 0c-10.414 2.127-21.163 4.628-30.182 3.207c5.768 46.685 9.044 77.855 30.182 115.512v-118.72zm-390.72 52.342c8.776 0 15.89 4.45 15.89 9.937c0 5.488-7.114 9.937-15.89 9.938c-8.778 0-15.893-4.45-15.893-9.938s7.115-9.937 15.892-9.937zm305.44 0c8.778 0 15.893 4.449 15.893 9.937c0 5.489-7.115 9.938-15.892 9.938s-15.89-4.45-15.89-9.938s7.113-9.937 15.89-9.937zM256 295.055a47 47 0 0 1-4.1 4.271c-7.385 6.78-16.593 11.361-25.931 13.455c-47.557 10.258-106.701 5.934-156.797-1.383c-17.011-2.484-24.294-5.647-27.34 11.497c-4.35 24.484 21.499 47.728 44.53 70.738c1.938 1.937 2.8 2.776 2.613 5.69c2.414 31.955 5.053 63.473 11.957 94.677h45.07c-.677-8.915 1.187-17.507 5.129-27.975c-6.171-15.747-10.355-34.688-.363-52.18c-1.848-21.207-.755-42.269 13.548-60.665c18.601-22.962 61.04-32.342 91.684-21.135c30.645-11.207 73.083-1.827 91.684 21.135c14.303 18.396 15.396 39.458 13.548 60.666c9.992 17.49 5.808 36.432-.363 52.18c3.942 10.467 5.806 19.06 5.129 27.974h45.07c6.904-31.204 9.543-62.722 11.957-94.678c-.187-2.913.675-3.752 2.614-5.69c23.03-23.009 48.879-46.253 44.529-70.737c-3.046-17.144-10.329-13.981-27.34-11.497c-50.096 7.317-109.24 11.641-156.797 1.383c-9.338-2.094-18.546-6.675-25.931-13.455a47 47 0 0 1-4.1-4.271m-28.729 50.449c-17.232-.256-34.73 5.441-47.863 18.842c-7.088 9.117-9.738 18.924-10.201 30.265c21.7-15.263 49.534-23.781 77.895-22.039v-24.138a76.8 76.8 0 0 0-19.83-2.93zm57.458 0a76.8 76.8 0 0 0-19.83 2.93v24.138c28.36-1.742 56.194 6.776 77.894 22.04c-.463-11.342-3.113-21.15-10.201-30.266c-13.133-13.401-30.63-19.098-47.863-18.842m-47.471 44.642c-23.725.118-53.462 12.998-69.776 30.854c-5.787 8.661-5.82 17.585-3.158 27.512c20.858-17.294 51.703-23.635 82.676-25.114V390.9c-3.087-.526-6.353-.77-9.742-.754m37.484 0c-3.39-.016-6.655.228-9.742.754v32.498c30.973 1.479 61.818 7.82 82.676 25.114c2.661-9.927 2.63-18.851-3.158-27.512c-16.314-17.856-46.051-30.736-69.776-30.854m-35.06 51.077c-21.798.181-60.852 12.549-71.287 30.023c-4.336 11.21-5.895 16.256-4.71 22.754h82.157v-52.436c-1.835-.25-3.905-.36-6.16-.341m32.636 0c-2.255-.02-4.325.092-6.16.341V494h82.156c1.186-6.498-.373-11.544-4.709-22.754c-10.435-17.474-49.489-29.841-71.287-30.023"
    />
  </svg>
);
const BODY_PARTS_LIST = [
  { id: "all", labelAr: "الكل", labelEn: "All", icon: <AllICon /> },
  { id: "chest", labelAr: "الصدر", labelEn: "Chest", icon: <ChestIcon /> },
  { id: "back", labelAr: "الظهر", labelEn: "Back", icon: <BackIcon /> },
  {
    id: "shoulders",
    labelAr: "الأكتاف",
    labelEn: "Shoulders",
    icon: <SholderIcon />,
  },
  { id: "upper arms", labelAr: "الذراعين", labelEn: "Arms", icon: <ArmIcon /> },
  { id: "upper legs", labelAr: "الأرجل", labelEn: "Legs", icon: <LegIcon /> },
  {
    id: "waist",
    labelAr: "البطن والخصر",
    labelEn: "Abs & Core",
    icon: <WaistIcon />,
  },
  { id: "cardio", labelAr: "رشاقة", labelEn: "Cardio", icon: <Cardio /> },
  {
    id: "lower legs",
    labelAr: "السمانة",
    labelEn: "Calves",
    icon: <LowerLegs />,
  },
];

const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-5 h-5 text-gray-400"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18 18 6M6 6l12 12"
    />
  </svg>
);

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    className="w-4 h-4 text-emerald-400"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m4.5 12.75 6 6 9-13.5"
    />
  </svg>
);

const CopyIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
    />
  </svg>
);

const SparklesIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5 text-amber-400"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
    />
  </svg>
);

const EyeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />
  </svg>
);

function ExerciseGifModalContent({
  initialSearch = "",
  initialMuscle = "all",
  onClose,
  onSelect,
}) {
  // إلغاء البحث التلقائي إذا كان النص عربي
  const safeInitialSearch = /[\u0600-\u06FF]/.test(initialSearch)
    ? ""
    : initialSearch;
  const [search, setSearch] = useState(safeInitialSearch);
  const [selectedBodyPart, setSelectedBodyPart] = useState(initialMuscle);
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [nextCursor, setNextCursor] = useState(null);
  const [totalCount, setTotalCount] = useState(0);
  const [copiedId, setCopiedId] = useState(null);

  // تخزين معرفات التمارين التي فشل تحميل الـ GIF الخاص بها لإلغاء وإخفاء كروتها فوراً
  const [brokenGifIds, setBrokenGifIds] = useState(new Set());
  const [previewExercise, setPreviewExercise] = useState(null);

  const debounceTimer = useRef(null);

  const fetchExercises = useCallback(
    async (queryStr, bodyPartStr, isAppend = false, cursor = "") => {
      if (isAppend) {
        setLoadingMore(true);
      }

      try {
        const res = await searchExerciseLibrary({
          search: queryStr,
          bodyPart: bodyPartStr,
          limit: 24,
          after: cursor,
        });

        if (res.success) {
          // استبعاد أي تمرين لا يحتوي على رابط GIF قبل الإضافة
          const validList = (res.exercises || []).filter(
            (e) =>
              e.gifUrl &&
              typeof e.gifUrl === "string" &&
              e.gifUrl.startsWith("http")
          );

          if (isAppend) {
            setExercises((prev) => [...prev, ...validList]);
          } else {
            setExercises(validList);
          }
          setHasNextPage(!!res.hasNextPage);
          setNextCursor(res.nextCursor);
          setTotalCount(res.total || 0);
        } else {
          if (!isAppend) setExercises([]);
          message.warning(res.error || "تعذر العثور على تمارين");
        }
      } catch (err) {
        console.error(err);
        if (!isAppend) setExercises([]);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    []
  );

  useEffect(() => {
    let ignore = false;
    const safeSearch = /[\u0600-\u06FF]/.test(initialSearch)
      ? ""
      : initialSearch;
    searchExerciseLibrary({
      search: safeSearch,
      bodyPart: initialMuscle,
      limit: 24,
    })
      .then((res) => {
        if (ignore) return;
        if (res.success) {
          const validList = (res.exercises || []).filter(
            (e) =>
              e.gifUrl &&
              typeof e.gifUrl === "string" &&
              e.gifUrl.startsWith("http")
          );
          setExercises(validList);
          setHasNextPage(!!res.hasNextPage);
          setNextCursor(res.nextCursor);
          setTotalCount(res.total || 0);
        } else {
          setExercises([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (ignore) return;
        console.error(err);
        setExercises([]);
        setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [initialSearch, initialMuscle]);

  const hasArabicInput = /[\u0600-\u06FF]/.test(search);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    // إلغاء البحث بالعربي: إذا وجد أي حرف عربي لا يتم إرسال طلب بحث
    if (/[\u0600-\u06FF]/.test(val)) {
      return;
    }

    debounceTimer.current = setTimeout(() => {
      fetchExercises(val.trim(), selectedBodyPart, false);
    }, 450);
  };

  const handleBodyPartChange = (partId) => {
    setSelectedBodyPart(partId);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    fetchExercises(search, partId, false);
  };

  const handleLoadMore = () => {
    if (!hasNextPage || loadingMore || !nextCursor) return;
    fetchExercises(search, selectedBodyPart, true, nextCursor);
  };

  // في حال فشل تحميل صورة الـ GIF لأي سبب يتم إلغاء الكارت فوراً وعدم عرضه للمستخدم
  const handleGifLoadError = (exerciseId) => {
    setBrokenGifIds((prev) => {
      const next = new Set(prev);
      next.add(exerciseId);
      return next;
    });
  };

  const handleCopyUrl = (e, exercise) => {
    e.stopPropagation();
    if (!exercise.gifUrl) return;

    navigator.clipboard.writeText(exercise.gifUrl);
    setCopiedId(exercise.exerciseId);
    message.success("تم نسخ رابط الـ GIF بنجاح 📋");
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const handleSelectExercise = (exercise) => {
    if (onSelect) {
      onSelect({
        gifUrl: exercise.gifUrl,
        name: exercise.name,
        targetMuscles: exercise.targetMuscles || [],
        bodyParts: exercise.bodyParts || [],
      });
    }
    setPreviewExercise(null);
    onClose();
  };

  // تصفية التمارين الصالحة فقط (التي لا تحتوي على أخطاء تحميل في الـ GIF)
  const visibleExercises = exercises.filter(
    (exercise) => exercise.gifUrl && !brokenGifIds.has(exercise.exerciseId)
  );

  return (
    <div className="flex flex-col gap-4 max-h-[88vh] overflow-hidden relative">
      {/* Modal Header */}
      <div className="flex items-start justify-between pb-3 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[var(--accent-violet)]/15 border border-[var(--accent-violet)]/30 flex items-center justify-center text-[var(--accent-violet)] shrink-0">
            <SparklesIcon />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[17px] font-black text-[var(--text-primary)] m-0">
                مكتبة حركات التمارين (ExerciseDB)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[var(--accent-violet)] text-[var(--accent-text-solid)]">
                تمارين مع GIF فعّال 🎬
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/10 text-amber-300 border border-amber-500/25">
                <span>⚠️</span>
                <span>البحث بالإنجليزية فقط</span>
              </span>
            </div>
            <p className="text-[12px] text-[var(--text-secondary)] m-0">
              ابحث عن أي تمرين باللغة الإنجليزية، يتم فحص وعرض التمارين التي
              تعمل حركاتها فقط
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-xl text-gray-400 hover:bg-white/5 transition-colors cursor-pointer"
          title="إغلاق"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-2">
        {/* Search Input */}
        <div className="relative w-full">
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
            <SearchIcon />
          </div>
          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder="Search exercises in English... (مثال: bench press, squat, bicep curl)"
            dir="auto"
            className="w-full pr-11 pl-10 py-2.5 bg-[var(--bg-elevated)] border border-[var(--border-color)] rounded-xl text-[14px] text-[var(--text-primary)] placeholder-gray-500 focus:outline-none focus:border-[var(--accent-violet)] transition-all font-medium"
          />
          {search && (
            <button
              onClick={() => {
                setSearch("");
                fetchExercises("", selectedBodyPart, false);
              }}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
            >
              <CloseIcon />
            </button>
          )}
        </div>

        {/* Arabic Input Warning (only shown if user types Arabic letters) */}
        {hasArabicInput && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11.5px] font-bold animate-pulse">
            <span>🚫</span>
            <span>
              تم إلغاء البحث بالعربي — يرجى كتابة اسم التمرين باللغة الإنجليزية
              للحصول على نتائج.
            </span>
          </div>
        )}

        {/* Muscle / Body Part Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-[12.5px]">
          {BODY_PARTS_LIST.map((part) => {
            const isSelected = selectedBodyPart === part.id;
            return (
              <button
                key={part.id}
                onClick={() => handleBodyPartChange(part.id)}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 whitespace-nowrap transition-all select-none cursor-pointer ${
                  isSelected
                    ? "bg-[var(--accent-violet)] text-[var(--accent-text-solid)]  border border-[var(--accent-violet)] "
                    : "bg-white/5 hover:bg-white/10 text-[var(--text-secondary)] border border-[var(--border-color)]"
                }`}
              >
                {part.icon}
                <span>{part.labelAr}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Exercises Content Grid */}
      <div className="flex-1 border-2 border-[var(--border-color)] rounded-2xl p-4 overflow-y-auto  max-h-[52vh] min-h-[300px]">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-center">
            <div className="w-10 h-10 border-3 border-[var(--accent-violet)] border-t-transparent rounded-full animate-spin" />
            <p className="text-[13px] font-bold text-[var(--text-secondary)]">
              جاري فحص وجلب التمارين ذات الحركات الفعّالة...
            </p>
          </div>
        ) : visibleExercises.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-center p-6 border border-dashed border-[var(--border-color)] rounded-2xl bg-white/[0.01]">
            <span className="text-4xl">🏋️‍♂️🔍</span>
            <h3 className="text-[15px] font-bold text-[var(--text-primary)] m-0">
              لم نتمكن من العثور على تمارين بحركات متوفرة
            </h3>
            <p className="text-[12px] text-[var(--text-secondary)] max-w-sm m-0">
              تأكد من كتابة اسم التمرين باللغة الإنجليزية (مثل bench press أو
              squat أو dumbbell curl)، أو اختر قسم العضلة من الأقسام بالأعلى.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {visibleExercises.map((exercise) => {
                const isCopied = copiedId === exercise.exerciseId;
                const muscleBadge =
                  exercise.targetMuscles?.[0] ||
                  exercise.bodyParts?.[0] ||
                  "تمرين عام";
                const equipBadge = exercise.equipments?.[0] || "";

                return (
                  <div
                    key={exercise.exerciseId}
                    className="group relative flex flex-col bg-[var(--bg-elevated)] border border-[var(--border-color)] hover:border-[var(--accent-violet)]/60 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    {/* Media (GIF) Box with Optimized Crisp Display */}
                    <div
                      onClick={() => setPreviewExercise(exercise)}
                      className="relative w-full h-[195px] bg-[#0b0c0e] overflow-hidden flex items-center justify-center cursor-pointer group/img"
                      title="انقر لتكبير ومعاينة الحركة"
                    >
                      <img
                        src={exercise.gifUrl}
                        alt={exercise.name}
                        loading="lazy"
                        onError={() => handleGifLoadError(exercise.exerciseId)}
                        className="max-w-[190px] max-h-[180px] rounded-2xl w-auto h-auto object-contain transition-transform duration-300 group-hover/img:scale-105"
                        style={{
                          imageRendering: "-webkit-optimize-contrast",
                          transform: "translateZ(0)",
                          backfaceVisibility: "hidden",
                        }}
                      />

                      {/* Top Badges */}
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-lg text-[10.5px] font-black bg-[var(--accent-violet)] text-[var(--accent-text-solid)] backdrop-blur-md uppercase">
                          {muscleBadge}
                        </span>
                      </div>

                      {equipBadge && (
                        <div className="absolute top-2.5 left-2.5">
                          <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-black/60 backdrop-blur-md text-gray-300 border border-white/10 uppercase">
                            {equipBadge}
                          </span>
                        </div>
                      )}

                      {/* Quick Copy URL Button on Hover */}
                      <button
                        type="button"
                        onClick={(e) => handleCopyUrl(e, exercise)}
                        title="نسخ رابط الـ GIF"
                        className="absolute bottom-2.5 left-2.5 p-2 rounded-xl bg-black/75 hover:bg-black text-white backdrop-blur-md border border-white/15 transition-all opacity-80 hover:opacity-100 cursor-pointer z-10"
                      >
                        {isCopied ? <CheckIcon /> : <CopyIcon />}
                      </button>
                    </div>

                    {/* Content Area */}
                    <div className="p-3.5 flex flex-col justify-between flex-1 gap-2.5">
                      <div>
                        <h4
                          className="text-[13.5px] font-black text-[var(--text-primary)] capitalize leading-snug line-clamp-2"
                          title={exercise.name}
                        >
                          {exercise.name}
                        </h4>
                        {exercise.secondaryMuscles?.length > 0 && (
                          <p className="text-[11px] text-[var(--text-secondary)] truncate mt-1">
                            مساعد: {exercise.secondaryMuscles.join("، ")}
                          </p>
                        )}
                      </div>

                      {/* Action Buttons: Preview + Select */}
                      <div className="grid grid-cols-[auto_1fr] gap-2 mt-1">
                        <button
                          type="button"
                          onClick={() => setPreviewExercise(exercise)}
                          className="py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-[var(--border-color)] text-[var(--text-primary)] text-[12px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                          title="تكبير ومعاينة الحركة"
                        >
                          <EyeIcon />
                          <span>معاينة</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectExercise(exercise)}
                          className="w-full py-2 px-3 rounded-xl bg-[var(--accent-violet)] text-[var(--accent-text-solid)] text-[12.5px] font-black flex items-center justify-center gap-1.5 cursor-pointer hover:brightness-110 active:scale-98 transition-all"
                        >
                          <span>اختر هذا التمرين</span>
                          <SelectIcon />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Load More Button */}
            {hasNextPage && (
              <div className="flex justify-center pt-2 pb-4">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-[var(--border-color)] text-[var(--text-primary)] text-[13px] font-bold flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                >
                  {loadingMore ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[var(--accent-violet)] border-t-transparent rounded-full animate-spin" />
                      <span>جاري تحميل المزيد...</span>
                    </>
                  ) : (
                    <>
                      <span>تحميل المزيد من التمارين</span>
                      <span>
                        <FitchIcon />
                      </span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal Footer / Info */}
      <div className=" border-[var(--border-color)] flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>مكتبة ExerciseDB OSS مفتوحة المصدر (تمارين بـ GIF نشط)</span>
        </div>
        <div className="flex items-center gap-3">
          <span>
            {visibleExercises.length > 0
              ? `${visibleExercises.length} تمرين متوفر`
              : ""}
          </span>
        </div>
      </div>

      {/* ── Enlarged Preview Lightbox ──────────────── */}
      {previewExercise && (
        <div
          onClick={() => setPreviewExercise(null)}
          className="absolute inset-0 z-50 flex items-center justify-center rounded-2xl p-4 bg-black/85 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col bg-[#141517] border border-[var(--border-color)] rounded-3xl p-5 max-w-md w-full shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold flex items-center gap-2 uppercase tracking-wider  text-white">
                  <span>معاينة حركة التمرين</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1.4em"
                    height="1.4em"
                    viewBox="0 0 24 24"
                  >
                    <path d="M0 0h24v24H0z" fill="none" />
                    <path
                      fill="currentColor"
                      d="M10 8.5v7c0 .41.47.65.8.4l4.67-3.5c.27-.2.27-.6 0-.8L10.8 8.1a.5.5 0 0 0-.8.4m1-5.27c0-.64-.59-1.13-1.21-.99c-1.12.26-2.18.7-3.12 1.3c-.53.34-.61 1.1-.16 1.55c.32.32.83.4 1.21.16c.77-.49 1.62-.85 2.54-1.05c.44-.1.74-.51.74-.97M5.1 6.51c-.46-.45-1.21-.38-1.55.16c-.6.94-1.04 2-1.3 3.12c-.14.62.34 1.21.98 1.21c.45 0 .87-.3.96-.74c.2-.91.57-1.77 1.05-2.53c.26-.39.18-.9-.14-1.22M3.23 13c-.64 0-1.13.59-.99 1.21c.26 1.12.7 2.17 1.3 3.12c.34.54 1.1.61 1.55.16c.32-.32.4-.83.15-1.21c-.49-.76-.85-1.61-1.05-2.53c-.09-.45-.5-.75-.96-.75m3.44 7.45c.95.6 2 1.04 3.12 1.3c.62.14 1.21-.35 1.21-.98c0-.45-.3-.87-.74-.96a8 8 0 0 1-2.53-1.05a.97.97 0 0 0-1.21.16a.972.972 0 0 0 .15 1.53M22 12c0 4.73-3.3 8.71-7.73 9.74c-.62.15-1.22-.34-1.22-.98c0-.46.31-.86.75-.97c3.55-.82 6.2-4 6.2-7.79s-2.65-6.97-6.2-7.79c-.44-.1-.75-.51-.75-.97c0-.64.6-1.13 1.22-.98C18.7 3.29 22 7.27 22 12"
                    />
                  </svg>
                </span>
                <h3 className="text-base font-black text-white capitalize m-0 mt-0.5">
                  {previewExercise.name}
                </h3>
              </div>
              <button
                onClick={() => setPreviewExercise(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Crisp Framed Animated GIF Showcase */}
            <div className="relative w-full max-w-[260px] mx-auto h-[220px] bg-[#0b0c0e] rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center mt-4 shadow-inner">
              <img
                src={previewExercise.gifUrl}
                alt={previewExercise.name}
                className="max-w-[220px] max-h-[200px] rounded-2xl w-auto h-auto object-contain"
                style={{
                  imageRendering: "-webkit-optimize-contrast",
                  transform: "translateZ(0)",
                  backfaceVisibility: "hidden",
                }}
              />
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => setPreviewExercise(null)}
                className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 text-xs font-bold transition-all cursor-pointer"
              >
                إغلاق
              </button>

              <button
                type="button"
                onClick={() => handleSelectExercise(previewExercise)}
                className="py-2.5 px-4 rounded-xl bg-[var(--accent-violet)] hover:brightness-110 text-[var(--accent-text-solid)] text-xs font-black flex items-center justify-center gap-1.5 shadow-lg transition-all cursor-pointer"
              >
                <span>اعتماد واختيار</span>
                <span>
                  <SelectIcon />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ExerciseGifModal({
  open,
  onClose,
  onSelect,
  initialSearch = "",
  initialMuscle = "all",
}) {
  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={1000}
      destroyOnHidden
      className="exercise-gif-modal"
      title={null}
      closable={false}
    >
      {open && (
        <ExerciseGifModalContent
          initialSearch={initialSearch}
          initialMuscle={initialMuscle}
          onClose={onClose}
          onSelect={onSelect}
        />
      )}
    </Modal>
  );
}
