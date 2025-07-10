import React from 'react';
import Banner from '../Banner/Banner';
import TopScholarships from '../TopScholarships/TopScholarships';
import ScholarshipBanner from '../ScholarshipBanner/ScholarshipBanner';
import ScholarshipNews from '../ScholarshipNews/ScholarshipNews';
import SuccessStories from '../SuccessStories/SuccessStories';
import VideoTutorials from '../VideoTutorials/VideoTutorials';
import OurExperts from '../OurExperts/OurExperts';
import Newsletter from '../Newsletter/Newsletter';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <TopScholarships></TopScholarships>
            <SuccessStories></SuccessStories>
            <ScholarshipNews></ScholarshipNews>
            <ScholarshipBanner></ScholarshipBanner>
            <VideoTutorials></VideoTutorials>
            <OurExperts></OurExperts>
            <Newsletter></Newsletter>
        </div>
    );
};

export default Home;