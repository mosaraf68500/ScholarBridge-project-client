import React from 'react';
import Banner from '../Banner/Banner';
import TopScholarships from '../TopScholarships/TopScholarships';
import ScholarshipBanner from '../ScholarshipBanner/ScholarshipBanner';
import ScholarshipNews from '../ScholarshipNews/ScholarshipNews';
import SuccessStories from '../SuccessStories/SuccessStories';
import VideoTutorials from '../VideoTutorials/VideoTutorials';
import OurExperts from '../OurExperts/OurExperts';
import Newsletter from '../Newsletter/Newsletter';
import WhyChooseUs from '../WhyChooseUs/WhyChooseUs';
import Experience from '../Experience/Experience';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <TopScholarships></TopScholarships>
            <SuccessStories></SuccessStories>
            <ScholarshipNews></ScholarshipNews>
            <ScholarshipBanner></ScholarshipBanner>
            <WhyChooseUs></WhyChooseUs>
            <VideoTutorials></VideoTutorials>
            <Experience></Experience>
            <OurExperts></OurExperts>
            <Newsletter></Newsletter>
        </div>
    );
};

export default Home;