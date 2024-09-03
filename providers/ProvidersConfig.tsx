"use client";
import React, { FC, ReactNode, useState } from "react";
import { ReduxProvider } from "./ReduxProvider";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import stylisRTLPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";
import { motion } from "framer-motion";

interface Props {
  children: ReactNode;
}

const ProvidersConfig: FC<Props> = ({ children }) => {
  const [isRtl, setIsRtl] = useState<boolean>(false)
  const cacheRtl = createCache({
    key: "apprtl",
    stylisPlugins: [prefixer, stylisRTLPlugin],
  });

  const cacheLtr = createCache({
    key: "appltr",
    stylisPlugins: [prefixer], // Only the prefixer, no RTL plugin
  });

  return (
    <CacheProvider value={isRtl ? cacheRtl : cacheLtr}>
      <ReduxProvider>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ ease: "easeInOut", duration: 1.75 }}
        >
          {children}
        </motion.div>
      </ReduxProvider>
    </CacheProvider>
  );
};

export default ProvidersConfig;
