import { motion as Motion } from "framer-motion"

const variants = {
    initial: {
        opacity: 0,
        rotateY: 45,
        scale: 0.95
    },
    animate: {
        opacity: 1,
        rotateY: 0,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    },
    exit: {
        opacity: 0,
        rotateY: -45,
        scale: 0.95,
        transition: {
            duration: 0.4,
            ease: "easeIn"
        }
    }
}



const PageAnimationWrapper = ({ children }) => {
    return (
        <Motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
            style={{ width: "100%" }}
        >
            {children}
        </Motion.div>
    )
}

export default PageAnimationWrapper
